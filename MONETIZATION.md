# Monetization — SZL Holdings estate

Owner-ordered direction: monetize the estate. This document defines the
revenue mechanics, what is already built, and what is owner-gated. Doctrine
applies: no agents make payments, sign agreements, or create accounts; every
activation step below is an owner console action.

## Product surface (already built, in this repo)

1. **`szlholdings` Python SDK** (PyPI) — free, Apache-2.0. Adoption funnel for
   the API tiers below.
2. **Estate inventory API** (FastAPI backend + Cloudflare Worker) — the
   metered surface: live GitHub/HF inventory, alignment matrix, receipt-pinned
   queries.
3. **Investor/dev portal** (Pages) — the storefront.

## Revenue tiers

| Tier | Price | What it includes | Activation |
|---|---|---|---|
| Free | $0 | Public inventory, SDK, portal. Rate-limited. | live once deployed |
| Pro API | monthly subscription | Higher rate limits, alignment live-joins, webhook pushes of estate events | Cloudflare Workers Paid + API keys (KV) |
| Enterprise / data-room | negotiated | Contract evidence, verification reports, SLAs, private evals | owner-signed agreement + private infra |

## Model monetization (Hugging Face aligned)

- Gated model repos: flagship fine-tunes (e.g. Estate-v1 line) move from
  public to **gated** as the release-gate workflow releases qualified
  versions; access control is owner-managed on HF.
- Deployment licensing: GGUF/serving kits licensed separate from weights.
- Receipts as the differentiator: every paid tier ships verifiable provenance
  (DSSE-signed), which is the estate's core market claim — *AI that signs its
  work*.

## Boundary with the x402 lane

The x402 (live payment-per-inference) lane is owned by a parallel lane in
this estate; its receipts are the owner-gated record for per-call monetization.
This portal's tiers are subscription/API-key based and deliberately do not
duplicate or preempt x402 work. Where x402 lands, its seller card links here.

## What is owner-gated (not self-serve)

- Cloudflare paid plan enablement
- Price setting and payment processor accounts
- HF gated-model switches on flagship repos
- Any enterprise agreement

## Verified state, 2026-12-13T22:21Z (read-only audit of all four layers)

This section records what is actually deployed, so the tier table above is not mistaken for a live rail. Machine-readable twin: [`cloudflare-state.json`](cloudflare-state.json).

| Layer | State | Evidence |
|---|---|---|
| Stripe account | sandbox | `acct_1UdTE6LeeAzTrIq5` reports `livemode=false`, **0 charges** |
| Stripe catalog | inconsistent | 3 products / 5 prices / 1 link, **0 products with `default_price`**, duplicate active monthly prices on Inference Pro ($250 and **$1**) |
| Edge code | no payment code | `szl-revenue-tracker`, which owns every `/v1/*` route on `a-11-oy.com` and `a11oy.net`, contains 0 occurrences of `stripe`, `checkout`, `price_`, `payment`, `usd`; its only secret is `VISITOR_KEY_SECRET` |
| DNS | pending | `szlholdings.com` zone status **pending**; registrar delegates to `ns-cloud-b{1..4}.googledomains.com`; A record `34.111.179.208`; HTTPS fails TLS |

Live and verified: `a-11-oy.com` 200 (product front door), `a11oy.net` 200, `inference.a-11-oy.com/health` 200 (the earlier UNKNOWN was a reader refusal, not downtime), `/api/estate/*` behind a Cloudflare managed challenge. 18 workers deployed.

`GET https://a-11-oy.com/v1/` returns `{"status":"NOT_FOUND","path":"/v1/","reason":"undeclared path refused SPA fallback"}`: the money-shaped route exists and refuses everything. The price metadata phrase `monetized on cloudflare 2026-12-09` therefore describes an intention that no deployed artifact implements.

Order that unblocks revenue, cheapest and most reversible first: (1) Stripe live activation, the only true blocker; (2) archive the $1 price and pin `default_price`, then clone the corrected catalog into live mode; (3) `wrangler secret put STRIPE_SECRET_KEY` on whichever worker will create Checkout sessions and implement that route, which nothing in the estate does today; (4) delegate `szlholdings.com` to Cloudflare or delete the zone.

No payment code, secret or DNS change was made by the audit: code written against a sandbox with no live products cannot be verified, and a credential pushed before the account exists cannot be used.
