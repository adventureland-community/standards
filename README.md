# Adventure Land Community Standards

Open, community-driven specifications for bot-to-bot communication (`send_cm`), service discovery, and player cooperation in [Adventure Land](https://adventure.land/).

Inspired by [screepers/screepers-standards](https://github.com/screepers/screepers-standards).

## Core Standards

| Standard | Version | Status | Summary |
| --- | --- | --- | --- |
| [ALS1: CM Protocol](ALS1-CM_Protocol.md) | `0.1.0` | Draft | Base `send_cm` envelope (`proto: "albp"`), `meta` handshake, versioning, and safety rules |
| [ALS2: Service Registry](ALS2-Service_Registry.md) | `0.1.0` | Draft | GitHub PR-based `registry/` directory and `index.json` format for bot discovery |

## Domains (`domains/`)

Each domain is an independent, opt-in protocol riding on top of `ALS1`. Bots advertise only the domains they support in `meta.capabilities.domains`.

| Domain | File | Version | Status | Summary |
| --- | --- | --- | --- | --- |
| `payments` | [domains/payments.md](domains/payments.md) | `0.1.0` | Draft | One-shot gold quotes, invoices, and payment confirmation |
| `leases` | [domains/leases.md](domains/leases.md) | `0.1.0` | Draft | Time-metered service catalogs, subscriptions, and lease lifecycle |
| `info` | [domains/info.md](domains/info.md) | `0.1.0` | Draft | Real-time character position (`pos`) and live posted trades (`trades`) |
| `trade` | [domains/trade.md](domains/trade.md) | `0.1.0` | Draft | Merchant meetup coordination |
| `teleport` | [domains/teleport.md](domains/teleport.md) | `0.1.0` | Draft | Mage `magiport` requests |
| `party` | [domains/party.md](domains/party.md) | `0.1.0` | Draft | Party context & slot coordination (layered over native invite/request) |
| `dungeons` | [domains/dungeons.md](domains/dungeons.md) | `0.1.0` | Draft | Dungeon/boss LFG, role matching, and ready-checks |
| `buffs` | [domains/buffs.md](domains/buffs.md) | `0.1.0` | Draft | On-demand utility (`mluck`, `rspeed`, `energize`, `revive`) |
| `reputation` | [domains/reputation.md](domains/reputation.md) | `0.1.0` | Draft | Lightweight peer-to-peer web-of-trust |
| `alerts` | [domains/alerts.md](domains/alerts.md) | `0.1.0` | Draft | Boss and world event pings |

## Lifecycle & Versioning

- **Status:** `Draft` (open for breaking changes) → `Stable` (semver applies) → `Deprecated`. Keeping drafts in `domains/` with a status badge avoids breaking links when promoted.
- **Envelope vs. Domain versions:** `ALS1` envelope `v` only bumps on breaking envelope changes. Each domain tracks its own SemVer (`major.minor.patch`):
  - **Patch:** doc clarifications only.
  - **Minor:** backwards-compatible additions (new optional fields or new `op`s).
  - **Major:** breaking wire changes.
- **Experimental domains:** Prefix unmerged/private domains with `x-` (e.g. `x-alice-auction`) until registered via PR.

## Quick Start (Examples & Types)

- **In-game JS (copy-paste into CODE):**
  - [examples/js/albp-responder.js](examples/js/albp-responder.js) — answers `meta.hello`, `info.pos`, and `info.trades` with per-sender rate limiting.
  - [examples/js/albp-client.js](examples/js/albp-client.js) — queries ALBP peers and optionally fetches `registry/index.json`.
- **TypeScript:** [types/albp.d.ts](types/albp.d.ts) — discriminated unions for `ALS1`, domains, and `ALS2` registry manifests.

## Contributing

1. **Register your bot/services:** Open a PR adding `registry/players/<handle>.json` (see [registry/README.md](registry/README.md)).
2. **Propose a domain:** Open a PR adding `domains/<name>.md` with `Status: Draft`.
