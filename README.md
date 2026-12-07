# Adventure Land Community Standards

Open, community-driven specifications for bot-to-bot communication (`send_cm`), service discovery, and player cooperation in [Adventure Land](https://adventure.land/).

Inspired by [screepers/screepers-standards](https://github.com/screepers/screepers-standards).

## Specifications

| Spec | Status | Summary |
| --- | --- | --- |
| [ALBP-01: Envelope & Meta](specs/ALBP-01-Envelope.md) | Stable (v1) | Core `send_cm` envelope, `meta` handshake (`hello`, `capabilities`, `nack`), and safety rules |
| [ALBP-02: Real-Time Info](specs/ALBP-02-Info.md) | Draft | On-demand character position (`info.pos`) and live posted trades (`info.trades`) |
| [ALBP-03: Services & Leases](specs/ALBP-03-Service.md) | Stable (v1) | Catalog, subscription, gold payment, and lease lifecycle (`catalog`, `subscribe`, `status`, `warn`, `end`) |
| [ALBP-04: Cooperation Domains](specs/ALBP-04-Coop.md) | Draft | Merchant meetups (`trade`), mage TP (`tp`), dungeons/bosses (`coop`), buffs (`buff`), reputation (`rep`), and event pings (`alert`) |

## Service Registry (Discovery)

Adventure Land has no global public memory segments like Screeps. To solve discovery without a centralized server, players can submit a PR adding a JSON file under [`registry/`](registry/README.md) to advertise their ALBP-capable characters and domains.

Bots can fetch the registry over HTTP (raw GitHub URL) to discover peers, then query live state (positions, trades, availability) directly in-game via `send_cm`.

## Contributing

1. **Register your bot/services:** Open a PR adding `registry/<your-handle>.json` (see [registry/README.md](registry/README.md)).
2. **Propose a new domain or change:** Open an issue or PR against `specs/`. Experimental domains should be namespaced (e.g. `yourname.auction`) until adopted.
