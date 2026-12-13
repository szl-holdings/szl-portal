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
| PyPI packages live | 13 |
| Stripe | 3 products, 5 prices, 1 payment link, **0 charges, livemode=false** |

## Alignment, stated exactly

- **49 repos** declare `Backing repo for HF Space SZLHOLDINGS/x`, and **49/49 targets resolve**. The convention works everywhere it is used.
- **Only 49 of 92 Spaces** carry that declaration. The other 43 are matched by name only.
- **6 public Spaces have no GitHub source**: `estate-release-heatmap`, `estate-ops-dashboard`, `leanproof-heatmap`, `trace-receipts`, `commander-bridge`, `gate-replay`.
- **5 repos advertise a Space that 404s**: `szl-portal` → `SZLHOLDINGS/szl-portal`; `cosmos` → `SZLHOLDINGS/cosmos` (live name is `szl-cosmos`); `szl-vertical-portal` → `SZLHOLDINGS/szl-vertical-portal` (live surface is `vertical-services`); `khipu-lab`; `energy-attest-holo`.
- **35/35 archived repos** do carry a canonical pointer. The two that look dangling are description-truncation artifacts, not broken links.

## Corrections to v1 of this register, made the same day

1. **P1 was wrong and is retracted.** v1 said six repos publish false `pip install` lines. Reading all six READMEs shows none claims a PyPI install; `szl-portal` explicitly states **NOT_PUBLISHED** and owner-gated, and ships a Trusted Publishing workflow. The v1 row was inferred from repository names, which is not evidence.
2. **H6 was overstated.** PyPI `szl-mesh 0.1.0` has always declared `License-Expression: Apache-2.0`. The defect was a repository with no `LICENSE` file and no `README`, not unlicensed software. Fixed in commits `0595c937` (LICENSE) and `dc333558` (README).
3. **H5 was mis-scoped.** All seven zero-byte repos are **already archived**; the residual is cosmetic. Only `szl-mesh` was a live repo with no README, and that is now fixed.

The three corrections share one cause: a name-level inference was written down as a finding. The register now only contains rows that were verified by reading the artifact.

## Money path

| Product | Price | Interval | default_price |
|---|---|---|---|
| SZL Governed Assurance | $1,000 | month | null |
| SZL Governed Inference Pro | $250 | month | null |
| SZL Governed Inference Pro | **$1** | month | null |
| SZL Estate Inference Credit Pack | $25 | one-time | null |
| SZL Estate Inference Credit Pack | $20 | one-time | null |

Account `acct_1UdTE6LeeAzTrIq5` reports `livemode=false` and zero charges: **the catalog is real and the rail is not.** The $1 price is active on the same product as the $250 price, and no product pins a default, so a checkout can resolve to a dollar. Live surfaces verified by HTTP: `a-11-oy.com` and `a11oy.net`; `inference.a-11-oy.com/health` was unreadable from this seat, which is **UNKNOWN, not downtime**.

## Owner-action queue

| # | Action | Why it cannot be done from a seat |
|---|---|---|
| 1 | Stripe: complete live activation, archive the $1 price, set `default_price` on all three products | The Stripe connector exposes no write tools |
| 2 | Connect Cloudflare (zone + `szl-revenue-tracker`) or publish the worker receipt | No Cloudflare connector exists in this seat, so edge state stays UNKNOWN |
| 3 | Repo settings batch: 5 dead homepages, ≤1 topic on 80 repos, backfill the 6 orphan Spaces | The GitHub connector has 46 tools and none writes repository settings |
| 4 | HF visibility and naming decree, then a batch after a Space → model dependency check | A business call, and a blind visibility flip can break live Spaces |
| 5 | PyPI publishing for the 6 undistributed repos | No PyPI token in this seat; `szl-portal` already documents the Trusted Publishing path |

## What was changed to produce this index

Additive only, three commits, no file overwritten, no visibility changed, no money moved, no spend:

- `szl-holdings/szl-mesh` `0595c937` — `LICENSE` (Apache-2.0, matching the distribution metadata)
- `szl-holdings/szl-mesh` `dc333558` — `README.md` (what the package is, what the repo holds, licence reconciliation)
- `szl-holdings/szl-portal` `42afa5b3` — `estate-index.json` (this register, machine-readable)
