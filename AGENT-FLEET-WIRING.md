# AGENT-FLEET-WIRING — Brev Launchables as a governed agent fleet

Status: **wired, verified, not yet spending.** 2026-12-14 ~00:45Z, Vibe CTO seat (device rail `betterwithage`).
Every command below was executed or is a direct transcription of a verified `--help`/`--explain` surface.

## 1. What is installed and verified

| Piece | Where | Evidence |
|---|---|---|
| Brev CLI v0.6.337 (linux/amd64) | WSL Ubuntu, `/root/.local/bin/brev` | `brev --version` → `Current Version: v0.6.337` |
| Windows wrapper | `C:\Users\steph\.local\bin\brev.cmd` (already on user PATH) | `brev --version` from PowerShell → v0.6.337 |
| Already authenticated | org `stephen-902dc6-ov4v` (id `org-3F4SQqzKA3fTOQwkPVFVRWFig4r`) | `brev ls` returned live instances, no login prompt |
| Agent skill | `/root/.claude/skills/brev-cli/`, `/root/.codex/skills/brev-cli/`, `/root/.agents/skills/brev-cli/` | `brev agent-skill install` → 9 files, `.version 40209e37` |

The CLI was installed **without sudo** (release tarball → `~/.local/bin`) because the device rail blocks `sudo`. That is the pattern for any future tool on this rail: fetch a release asset, unpack into `$HOME/.local/bin`, never escalate.

## 2. Current fleet, observed not assumed

```
NAME        STATUS   BUILD      SHELL  ID          MACHINE      GPU
blackwell2  RUNNING  COMPLETED  READY  rongqbgnaw  g7e.2xlarge  RTX PRO Server 6000
blackwell   RUNNING  COMPLETED  READY  zaguxuqbem  g7e.8xlarge  RTX PRO Server 6000
```

Both are **sibling seats' GPU lanes** and are left untouched (zero-stomp). They are running and therefore billing; that is the owner's call, not this seat's. Flagging it is the job, stopping them is not.

## 3. The launchables, and what each is actually for

From `brev.nvidia.com/agents` (three base agents) and the Physical AI section (three pipeline launchables):

| Launchable | What it is | Lane it earns |
|---|---|---|
| **OpenClaw** | bootstrap flow that brings OpenClaw up on a fresh Ubuntu/Debian NVIDIA environment | the generic worker harness; the base layer the other two build on |
| **NemoClaw** | NVIDIA blueprints: tuned harness + Nemotron + **OpenShell secure runtime** that governs agent access to files, network, credentials and tools | **the governor.** This is the only launchable whose value matches our thesis: policy-bound autonomy with telemetry |
| **Hermes** | CPU VM, secure browser dashboard, first-run provider setup (NIM/OpenAI/Anthropic/Gemini), TUI, terminal messaging | the long-lived, human-watchable control surface |
| Neural Reconstruction (NuRec) | multi-sensor driving recordings → editable 3D scenes | not ours yet; becomes relevant only if the AV dataset line opens |
| Defect Image Generation (Cosmos + Isaac Sim) | synthetic defect images for PCBA/metal/glass AOI | a real revenue lane for the assurance product, not an agent lane |
| Video Data Augmentation (Cosmos) | RGB video → annotated, model-ready datasets | eval-corpus factory for the video families |

## 4. Six lanes, each with a scope narrower than a human's

The rule that makes a fleet safe is not "trusted agent", it is **"agent with one verb"**. Each lane below is a CPU job (agents here are network- and tool-bound, not compute-bound; the Brev docs recommend CPU for tool use, sandboxed code and web work).

| Lane | Launchable | Instance | The single verb | Output |
|---|---|---|---|---|
| **L1 scout** | Generic Agent Sandbox | `m8g.medium` $0.04/hr | read public surfaces, report | leader pack + findings receipt |
| **L2 eval-driver** | NemoClaw | `n2d-standard-2` $0.07/hr | drive one eval run, never score it | run manifest + artifact hashes |
| **L3 witness** | Hermes | `n2d-highcpu-2` $0.09/hr | re-hash published receipts, disagree out loud | mismatch issue or a clean counter-signature |
| **L4 scribe** | Hermes | `n2d-standard-2` $0.07/hr | draft index/doc updates from a diff | propose-only PR |
| **L5 triage** | NemoClaw (OpenShell policy) | `n2d-highcpu-2` $0.09/hr | scan, classify, cite | GHSA/dependency report, no writes |
| **L6 scout-2** | Generic Agent Sandbox | `m8g.medium` $0.04/hr | watch competitor/leader surfaces | delta report |

Cost envelope if all six ran 8 hours a day: **$0.04+0.07+0.09+0.07+0.09+0.04 = $0.40/hr → $3.20/day → ~$96/month** at full duty. Idle-stopped, a single lane costs under a dollar a day. This is the cheapest real capability in the estate, and it is the only one that adds judgment rather than artifacts.

## 5. The guardrail contract (this is the moat, not the paperwork)

Six clauses. An agent that violates one does not run again.

1. **Every run ends in a receipt** at `wave-logs/agents/<date>/<lane>/<run>.json`: `{agent, lane, image_sha, prompt_sha, tool_calls[], artifacts[{name, sha256}], cost_usd, verdict}`. No receipt, no run: the same iron rule the human lanes already follow.
2. **No secret ever enters an environment variable.** Brev managed secrets, bound at launch: `brev launch <id> --param-secret API_TOKEN=msec-abc:v1`. Rotating a secret must not require rebuilding an agent.
3. **Deny-by-default tool policy.** NemoClaw's OpenShell policy per lane: filesystem read/write confined to `/workspace`, network allowlist per lane, and **no write verb against our repos** except `propose-only PR`. L5 gets a read-only token even for that.
4. **Spend is typed, not ambient.** CPU lanes may be created by this seat; any GPU lane needs a named owner word. A seat that can silently open a GPU billing line is a liability, not an employee.
5. **Terminate on idle, and prove it.** `brev stop <id>` at the end of every job, plus a nightly `brev ls` audit that publishes the running set. An agent fleet whose idle cost is invisible is a leak.
6. **Propose, never promote.** Agents may produce PRs, receipts, reports and disagreements. Merging, visibility flips, price changes and promotions stay owner acts. This is the same line the human seats hold, and it does not move because the proposer is software.

## 6. Exact commands

```bash
# inspect a launchable without provisioning anything (no spend)
brev launch env-XXXX --explain

# a CPU agent sandbox, named, with a startup script baked in
brev create szl-agent-01 \
  --type m8g.medium \
  --startup-script /workspace/agents/l1-scout/bootstrap.sh

# run a launchable remotely with a managed secret bound to a parameter
brev launch env-XXXX --name szl-l3-witness --param PORT=8080 --param-secret API_TOKEN=msec-abc:v1

# reach it, push the job, pull the receipts back
brev shell szl-agent-01
brev exec szl-agent-01 -- "cd /workspace && ./run-lane.sh L3"
brev copy szl-agent-01:/workspace/receipts ./receipts-L3

# the discipline: stop it, then prove the fleet is what you think it is
brev stop szl-agent-01
brev ls
```

From the Windows rail, the same commands run as `brev ...` through the wrapper; the CLI is on PATH for every future session.

## 7. Gated, explicitly

- **Launchables are created in the console**, not by CLI, and their IDs are not enumerable from this seat (the `/agents` page is a JS app that requires sign-in). Getting an ID requires either the owner pasting it, or the CLI being logged in to the same account in a browser session. This is why the spec names `env-XXXX` rather than pretending to know one.
- **Creating the first CPU sandbox is spend.** At $0.04/hr it is a rounding error, but it is still a billing line, so it waits for one word.
- **NemoClaw's OpenShell policy files** are the real integration work and are not downloadable without the launchable being inspected; `--explain` is the read-only path to them.

## 8. First three moves, cheapest first

1. `brev launch <nemoclaw-id> --explain` on an owner-supplied ID: read the image, parameters and policy without provisioning.
2. Create **one** CPU sandbox (`m8g.medium`, $0.04/hr) and run **L1 scout** for a single job with a receipt, to prove the contract end to end for under five cents.
3. Only then widen to L3 witness, because a witness that cannot be re-run is theatre.

Zero spend so far. Two sibling GPU nodes observed running and left alone.
