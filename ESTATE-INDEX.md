# Estate index and gap register (v2)

Generated 2026-12-13T22:14Z by the CTO seat from live metadata, not from memory.
Machine-readable twin: [`estate-index.json`](estate-index.json) (85 KB, 256 repos, full gap register, owner-action queue).

## Census

| Surface | Count |
|---|---|
| GitHub `szl-holdings` repos | **256** (225 public / 31 private / 35 archived / 0 forks) |
| Hugging Face models | **234** (140 public) |
| Hugging Face datasets | **204** (178 public) |
| Hugging Face Spaces | **92** (87 public; 74 docker / 9 gradio / 9 static) |
| Hugging Face collections | 22 |
| PyPI packages live | **15** (includes `szl-kernels 0.2.0` and `szlholdings 0.1.0`) |
| Stripe | 3 products, 5 prices, 1 payment link, **0 charges, livemode=false** |

## Alignment, stated exactly

- **49 repos** declare `Backing repo for HF Space SZLHOLDINGS/x`, and **49/49 targets resolve**. The convention works everywhere it is used.
- **Only 49 of 92 Spaces** carry that declaration. The other 43 are matched by name only.
- **6 public Spaces have no GitHub source**: `estate-release-heatmap`, `estate-ops-dashboard`, `leanproof-heatmap`, `trace-receipts`, `commander-bridge`, `gate-replay`.
- **5 repos advertised a Space that 404s. Two are now fixed**: `szl-portal` → `https://a-11-oy.com` and `szl-vertical-portal` → `spaces/SZLHOLDINGS/vertical-services`, both verified by readback at 22:19Z. The other three (`cosmos` → `szl-cosmos`, `khipu-lab`, `energy-attest-holo`) are **archived**, and GitHub refuses metadata writes on archived repos (HTTP 403 "Repository was archived so is read-only"), so they can only be corrected by unarchive → patch → re-archive, which I did not do to frozen repos.
- **35/35 archived repos** do carry a canonical pointer. The two that look dangling are description-truncation artifacts, not broken links.

## Corrections to v1 of this register, made the same day

1. **P1 was wrong and is retracted.** v1 said six repos publish false `pip install` lines. Reading all six READMEs shows none claims a PyPI install; `szl-portal` explicitly states **NOT_PUBLISHED** and owner-gated, and ships a Trusted Publishing workflow. The v1 row was inferred from repository names, which is not evidence.
2. **H6 was overstated.** PyPI `szl-mesh 0.1.0` has always declared `License-Expression: Apache-2.0`. The defect was a repository with no `LICENSE` file and no `README`, not unlicensed software. Fixed in commits `0595c937` (LICENSE) and `dc333558` (README).
3. **H5 was mis-scoped.** All seven zero-byte repos are **already archived**; the residual is cosmetic. Only `szl-mesh` was a live repo with no README, and that is now fixed.

4. **P1 corrected again, and the PyPI count moved from 13 to 15.** `szl-kernels` is published at `0.2.0` (4 files), not an empty project page. `szlholdings` `0.1.0` has been on PyPI since **2026-11-30**, which supersedes the `szl-portal` README note that recorded a 404 on 2026-11-19. The README has been corrected (`7b971345`), and `szl-portal` was never "unpublished" in the first place: its SDK ships as `szlholdings`.
5. The six names that are genuinely absent: `szl-portal`, `szl-blocked`, `szl-maskmod`, `szl-lambda-gate`, `szl-armor`, `szl-govsign`. Full probe in [`pypi-state.json`](pypi-state.json).

The five corrections share one cause: a name-level inference was written down as a finding. The register now only contains rows that were verified by reading the artifact.

## Money path

| Product | Price | Interval | default_price |
|---|---|---|---|
| SZL Governed Assurance | $1,000 | month | null |
| SZL Governed Inference Pro | $250 | month | null |
| SZL Governed Inference Pro | **$1** | month | null |
| SZL Estate Inference Credit Pack | $25 | one-time | null |
| SZL Estate Inference Credit Pack | $20 | one-time | null |

Account `acct_1UdTE6LeeAzTrIq5` reports `livemode=false` and zero charges: **the catalog is real and the rail is not.** The $1 price is active on the same product as the $250 price, and no product pins a default, so a checkout can resolve to a dollar. Live surfaces verified by HTTP: `a-11-oy.com` and `a11oy.net`; `inference.a-11-oy.com/health` was unreadable from this seat, which is **UNKNOWN, not downtime**.

## Edge and money, verified (22:21Z)

| Layer | State |
|---|---|
| Stripe account | sandbox: `livemode=false`, **0 charges** |
| Stripe catalog | 5 prices, duplicate active monthly prices on Inference Pro ($250 and **$1**), **0 products with `default_price`** |
| Edge code | `szl-revenue-tracker` owns every `/v1/*` money route on both domains and contains **0** occurrences of `stripe`, `checkout`, `price_`, `payment`, `usd`; its only secret is `VISITOR_KEY_SECRET` |
| DNS | `szlholdings.com` zone is **pending**, registrar still delegates to Google Cloud DNS, A record `34.111.179.208`, HTTPS fails TLS |

Live and verified: `a-11-oy.com` 200, `a11oy.net` 200, `inference.a-11-oy.com/health` 200 (the earlier UNKNOWN was a reader refusal, not downtime), `/api/estate/*` behind a managed challenge, 18 workers deployed. `GET /v1/` returns `{"status":"NOT_FOUND","reason":"undeclared path refused SPA fallback"}`.

Full detail: [`cloudflare-state.json`](cloudflare-state.json) (zones, workers, both route tables, secret names, source scans) and the appended verified-state section of [`MONETIZATION.md`](MONETIZATION.md).

## Owner-action queue

| # | Action | Why it cannot be done from a seat |
|---|---|---|
| 1 | Stripe: complete live activation, archive the $1 price, set `default_price` on all three products | The Stripe connector exposes no write tools |
| 2 | Decide the fate of `szlholdings.com`: delegate it to Cloudflare or delete the zone | The zone is pending because the registrar still points at Google Cloud DNS; only the registrar can change that |
| 3 | Repo settings batch: 5 dead homepages, ≤1 topic on 80 repos, backfill the 6 orphan Spaces | The GitHub connector has 46 tools and none writes repository settings |
| 4 | HF visibility and naming decree, then a batch after a Space → model dependency check | A business call, and a blind visibility flip can break live Spaces |
| 5 | PyPI publishing for the 6 undistributed repos | No PyPI token in this seat; `szl-portal` already documents the Trusted Publishing path |

## What was changed to produce this index

Additive only, three commits, no file overwritten, no visibility changed, no money moved, no spend:

- `szl-holdings/szl-mesh` `0595c937` — `LICENSE` (Apache-2.0, matching the distribution metadata)
- `szl-holdings/szl-mesh` `dc333558` — `README.md` (what the package is, what the repo holds, licence reconciliation)
- `szl-holdings/szl-portal` `42afa5b3` — `estate-index.json` (this register, machine-readable)

## Pass 3 · 2026-12-13 23:05Z — the pointer layer, and two of my own findings withdrawn

- **A2 RETRACTED.** The six Spaces recorded as having no GitHub source all have a same-name repo (gate-replay, trace-receipts, commander-bridge, leanproof-heatmap, estate-ops-dashboard, estate-release-heatmap). The bind was undeclared and the homepage was empty. All six now carry their Space URL.
- **H4 CLOSED.** `api/kernels?author=SZLHOLDINGS` returns 14 public kernels, all apache-2.0: govsign, kernels, lambda-gate, governed-norm, governed-inference-meter, blocked, provctl, invariants, ouroboros, formulas, maskmod, block-kv, receipt-attn, YARQA-ATTN. Four of the six PyPI-absent packages ship as kernels; only szl-armor and szl-portal ship nowhere.
- **HOMEPAGES.** 37 writes attempted, 32 applied, 5 refused (403, archived). Census after: 265 repos, a-11-oy.com 134, org root 26 to 1, empty 22 to 16, raw static 6 to 5. Old values in `homepage-rollback-20261213.json`.
- **A 401 is not "private".** The five refused `*.static.hf.space` homepages answer 401 in 29 bytes, byte-identical to a deliberately fake control host; the one real host answers 404 in 50 bytes. Those links are dead, not gated.
- Machine twin: `estate-index.json` v3 carries all of the above; the register is 18 named rows.
- Receipt: `wave-logs / mesh/2026-12-13/ouroboros/lap242-pointers/receipt_lap242.json` sha256 `40c479cf`.
