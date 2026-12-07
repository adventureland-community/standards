# ALBP-04: Cooperation Domains (Draft)

**Status:** Draft  
**Domains:** `trade`, `tp`, `coop`, `buff`, `rep`, `alert`

These domains are early drafts for community feedback. Each is independently opt-in via `meta.capabilities.domains`.

---

## `trade` — Merchant Meetup Coordination

| `op` | Direction | Fields | Reply |
| --- | --- | --- | --- |
| `meet` | client → merchant | `where: { map, x?, y? }`, optional `want` / `offer` (`{ item, level?, q?, price? }`), `ttl_ms?` | `meet_ack` (`accepted`, `eta_ms?`, `where`) or `meta.nack` (`busy` \| `declined`) |
| `arrived` | either → other | `where: { map, x, y }` | — |

---

## `tp` — Mage Magiport Requests

Can be free (allies/public) or paired with `service` for paid TPs.

| `op` | Direction | Fields | Reply |
| --- | --- | --- | --- |
| `request` | client → mage | `target?: { map, x?, y? }` (omit = mage's current spot) | `accept` (`eta_ms?`, `cost?`) or `meta.nack` (`busy` \| `no_mana` \| `denied`) |
| `ready` | mage → client | `map`, `x`, `y` | *(mage casts `magiport`)* |

---

## `coop` — Dungeons, Instances & Bosses

| `op` | Direction | Fields | Reply |
| --- | --- | --- | --- |
| `lfg` | host → peer / hub | `activity` (e.g. `"crypt"`, `"winter_instance"`, `"franky"`), `roles_needed: string[]`, `where?`, `key_holder?` | `join` |
| `join` | client → host | `activity`, `role` (`"tank"` \| `"priest"` \| `"dps"` \| `"any"`), `ready: boolean` | `status` (`accepted` \| `full`) |
| `ready_check` | host → group | `activity`, `timeout_ms` | `ready` (`ok: boolean`) |

---

## `buff` — On-Demand Utility

| `op` | Direction | Fields | Reply |
| --- | --- | --- | --- |
| `request` | client → caster | `skill` (`"mluck"` \| `"rspeed"` \| `"energize"` \| `"revive"`), `where?: { map, x, y }` | `accept` (`eta_ms?`, `cost?`) or `meta.nack` |

---

## `rep` — Lightweight Web-of-Trust

Because Adventure Land authenticates `e.name` on every CM, peer-to-peer vouching works without cryptographic signatures—trust is anchored in who you ask.

| `op` | Direction | Fields | Reply |
| --- | --- | --- | --- |
| `query` | client → peer | `subject` (character name) | `score` (`subject`, `stance: "trusted"` \| `"neutral"` \| `"avoid"`, `tags?: string[]`, `note?`) |
| `vouch` | peer → peer | `subject`, `stance`, `tags?`, `note?` | *(optional ack)* |

---

## `alert` — Boss & Event Pings

| `op` | Direction | Fields | Notes |
| --- | --- | --- | --- |
| `event` | scout → subscriber | `kind` (`"boss"` \| `"event"`), `id` (e.g. `"pinkgoo"`, `"snowman"`, `"franky"`), `where: { map, x, y, server }`, `hp_pct?` | One-way push; opt-in via `service` or allowlist |
