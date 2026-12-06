import {strict as assert} from 'node:assert';
import {readFile} from 'node:fs/promises';
import {test} from 'node:test';

const source = await readFile(new URL('../cloudflare/worker/index.js', import.meta.url));
const {default: worker} = await import('data:text/javascript;base64,' + source.toString('base64'));
const repo = id => ({id, archived:id % 5 === 0, private:false, owner:{login:'szl-holdings'}});
const page = Array.from({length:100}, (_,i) => repo(i+1));

async function observe(t, getPage, getHub = () => Response.json([])) {
  let writes = 0;
  const caches = {default:{match:async () => undefined, put:async () => { writes++; }}};
  const previous = globalThis.caches;
  globalThis.caches = caches;
  t.after(() => { if(previous === undefined) delete globalThis.caches; else globalThis.caches = previous; });
  t.mock.method(globalThis, 'fetch', async input => {
    const url = new URL(input);
    return url.host === 'api.github.com' ? getPage(Number(url.searchParams.get('page'))) : getHub(url.pathname);
  });
  const response = await worker.fetch(new Request('https://portal.example/v1/summary'), {}, {waitUntil(){}});
  return {body:await response.json(), cache:response.headers.get('Cache-Control'), writes};
}

test('counts a complete second page and preserves zero for a successful empty Hub list', async t => {
  const result = await observe(t, n => Response.json(n===1 ? page : [repo(101)]));
  assert.equal(result.body.github.repos_total,101);
  assert.equal(result.body.github.repos_active,81);
  assert.equal(result.body.github.repos_archived,20);
  assert.equal(result.body.github.census_complete,true);
  assert.equal(result.body.huggingface.spaces_public,0);
  assert.equal(result.body.census_version,2);
  assert.equal(result.writes,1);
});

for (const [name,second] of [
  ['failed page',() => new Response('',{status:403})],
  ['repeated page',() => Response.json([repo(1)])],
  ['invalid archive flag',() => Response.json([{...repo(101),archived:null}])],
]) test(name+' leaves the GitHub dimension unavailable and bypasses the cache',async t => {
  const result=await observe(t,n => n===1 ? Response.json(page) : second());
  assert.equal(result.body.github,null);
  assert.equal(result.body.huggingface.models_public,0);
  assert.equal(result.cache,'no-store');
  assert.equal(result.writes,0);
});

test('a truncated Hub dimension leaves other dimensions available',async t => {
  const result=await observe(t,() => Response.json([]), path => path.endsWith('datasets')
    ? Response.json([],{headers:{Link:'<https://huggingface.co/api/datasets>; rel="next"'}})
    : Response.json([{id:'SZLHOLDINGS/example',private:false}]));
  assert.equal(result.body.github.repos_total,0);
  assert.deepEqual(result.body.huggingface,{models_public:1,datasets_public:null,spaces_public:1});
  assert.equal(result.writes,0);
});

for (const [name, rows, headers] of [
  ['malformed Link', [{id:'SZLHOLDINGS/m'}], {Link:'malformed'}],
  ['empty Link', [{id:'SZLHOLDINGS/m'}], {Link:''}],
  ['duplicate ID', [{id:'SZLHOLDINGS/m'}, {id:'SZLHOLDINGS/m'}], {}],
  ['private row', [{id:'SZLHOLDINGS/m',private:true}], {}],
  ['invalid visibility', [{id:'SZLHOLDINGS/m',private:null}], {}],
  ['empty asset name', [{id:'SZLHOLDINGS/'}], {}],
]) test(name+' denies incomplete Hub counts without caching',async t => {
  const result=await observe(t,() => Response.json([]), path => path.endsWith('models')
    ? Response.json(rows,{headers}) : Response.json([]));
  assert.equal(result.body.huggingface.models_public,null);
  assert.equal(result.body.huggingface.datasets_public,0);
  assert.equal(result.cache,'no-store');
  assert.equal(result.writes,0);
});
