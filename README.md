# szl-portal

The front door to the **SZL Holdings** governed-AI estate.

[![org: szl-holdings](https://img.shields.io/badge/org-szl--holdings-black)](https://github.com/szl-holdings)
[![license](https://img.shields.io/badge/license-Apache--2.0-blue)](LICENSE)
[![doctrine](https://img.shields.io/badge/doctrine-control%20before%20action%20%C2%B7%20evidence%20after-blue)](https://github.com/szl-holdings/szl-doctrine)

This repository is the single investor- and developer-facing surface for the
whole estate, aligned across GitHub (`szl-holdings`), Hugging Face
(`SZLHOLDINGS`), PyPI, and Cloudflare. Portal v1 (PR #2, 2026-11-19) adds the
deployable artifacts; every claim below stays dated and owner-gated where
required.

## Scope and data boundary

This repository is the single investor- and developer-facing surface for the SZL Holdings governed-AI estate. Whether it is non-clinical, accepts patient data or PHI, or is synthetic-only is UNKNOWN; the excerpt states no clinical or data-acceptance boundary.

## What is in this repo (portal v1)

| Layer | Directory | What it is |
|---|---|---|
| Frontend | `frontend/` | investor/dev portal (static, Cloudflare Pages-ready) |
| Backend | `backend/` | FastAPI estate inventory API (source in repo; not deployed) |
| Python SDK | `src/szlholdings/` | `szlholdings` package source, published to PyPI as `0.1.0` |
| Edge API | `cloudflare/worker/` | Cloudflare Worker mirror kit (deploy owner-gated) |
| Alignment | `ALIGNMENT.md` + bundled snapshot | GitHub ↔ Hugging Face source map, provenance-labeled |
| Delivery kit | `INVESTOR.md` `DEVELOPER.md` `MONETIZATION.md` `cloudflare/RUNBOOK.md` | investor brief, dev quickstart, revenue model, deploy runbook |
| Integrity | `PORTAL_MANIFEST.sha256` | per-file sha256 manifest of this build |

## Audit state (MEASURED 2026-11-19)

| Component | State | Evidence |
|---|---|---|
| Link index (this README) | **PRESENT** | this file |
| FastAPI backend | **SOURCE_PRESENT_IN_REPO** (PR #2); not deployed — any public service is owner-gated | `backend/app.py` |
| `szlholdings` Python SDK (PyPI) | **PUBLISHED** `0.1.0` on 2026-11-30 (`pypi.org/project/szlholdings`, wheel + sdist verified 2026-12-13); the earlier NOT_PUBLISHED note, which recorded a 404 on 2026-11-19, is superseded | `src/szlholdings/` |
| Cloudflare Pages/Worker mirror | **KIT_PRESENT_IN_REPO**; NOT_DEPLOYED — billing and DNS are owner-only per doctrine | `cloudflare/` |
| Monetization docs | **PRESENT** in this repo | `MONETIZATION.md` |

> A same-day audit (PR #1, measured 21:10Z) correctly found none of these in
> the repo and removed the earlier unbacked promises. Portal v1 (PR #2, merged
> after that audit) adds the actual artifacts while keeping the same rule:
> nothing is claimed as deployed or published that is not, and every
> activation step remains owner-gated. Estate doctrine: honest UNKNOWN over
> fabricated green.

## The estate map

## What this is NOT

- The FastAPI backend is not deployed; its source is present in the repository, and any public service is owner-gated.
- The Cloudflare Pages/Worker mirror is not deployed; only its kit is present in the repository.
- Cloudflare billing and DNS are owner-only under the estate doctrine.
- No artifact is claimed as deployed or published when it is not, and every activation step remains owner-gated.

```mermaid
graph LR
    PORTAL["szl-portal<br/>(this index + portal v1)"] --> GH["github.com/szl-holdings<br/>receipts-native source estate"]
    PORTAL --> HF["huggingface.co/SZLHOLDINGS<br/>models, datasets, Spaces"]
    PORTAL --> PROOF["a11oy.net<br/>proof and verification registry"]
    GH --> APP["a-11-oy.com<br/>Command Center product"]
    GH --> CONSOLE["Frontier Console<br/>observability"]
    HF --> INFER["inference.a-11-oy.com<br/>x402-metered gateway"]
    HF --> BENCH["puzzle-frontier, khipu-x1<br/>benchmarks and tooling"]
```

## Investor path

- Estate doctrine: [szl-doctrine](https://github.com/szl-holdings/szl-doctrine)
- One-page honest flagship status: [a11oy README](https://github.com/szl-holdings/a11oy#honest-status)
- Frontier evidence, byte-exact mirrors: [frontier-54-runs](https://github.com/szl-holdings/frontier-54-runs), [frontier-55-runs](https://github.com/szl-holdings/frontier-55-runs)
- Monetization model for this portal: [MONETIZATION.md](MONETIZATION.md); estate receipts: [puzzle-frontier investor docs](https://github.com/szl-holdings/puzzle-frontier/blob/main/docs/INVESTOR.md), szl-billing (`szl-holdings/szl-billing`, private repository; link removed)
- Live revenue-gated gateway: [inference.a-11-oy.com](https://inference.a-11-oy.com) (/health returned {"status":"ok"} on 2026-11-19)

## Developer path

- Build with source: [github.com/szl-holdings](https://github.com/szl-holdings)
- Hub inventory: [huggingface.co/SZLHOLDINGS](https://huggingface.co/SZLHOLDINGS)
- This repo's SDK: `pip install szlholdings==0.1.0` (published), or `pip install -e .` then `pytest` for source work; publish path is tokenless Trusted Publishing (see `.github/workflows/publish-pypi.yml`)
- Receipts spec for integrators: [governed-receipt-spec](https://github.com/szl-holdings/governed-receipt-spec)

## Use limits

- A link, a badge or a running surface is not a certification. Check dated evidence at the target before relying on any claim.
- This index is a convenience, not the source of truth. The system of record for each claim is the receipt or repository it links to.
- Source present in this repo is not the same as deployed or published; the audit-state table above is the boundary.

## License

Apache-2.0, aligned with the estate. (c) SZL Holdings.

---

<div align="center"><sub>SZL Holdings · szl-portal · honest index + gated v1 artifacts · Apache-2.0</sub></div>
