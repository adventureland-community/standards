# Domain: `payments`

**Version:** `0.1.0`  
**Status:** Draft  
**Requires:** [ALS1](../ALS1-CM_Protocol.md)

## Overview

Lightweight one-shot gold quoting and payment confirmation over `send_cm`. Reusable by any domain that charges a flat fee (e.g. [`teleport`](teleport.md), [`buffs`](buffs.md), [`trade`](trade.md)).

For time-metered subscriptions (e.g. gold per minute), see [`leases`](leases.md).

## Operations

| `op` | Direction | Required fields | Notes |
| --- | --- | --- | --- |
| `quote` | client → provider | `ref` (e.g. `{ domain: "teleport", op: "request" }`) | Optional; provider replies with `invoice` |
| `invoice` | provider → client | `invoice_id`, `pay_to`, `amount`, `expires_at` | `amount` in gold; payment must arrive before `expires_at` |
| `paid` | provider → client | `invoice_id`, `payer`, `amount` | Sent once `send_gold(pay_to, amount)` is received |

Rejects use `meta.nack` (`below_min` | `wrong_payer` | `pending_expired` | `declined`).

## Rules

- `invoice` does **not** move gold; the buyer calls `send_gold(pay_to, amount)` in-game.
- Gold counts only when matching an active, unexpired `invoice_id` from the expected `payer` (or any payer if unspecified).
- Fulfillment happens in the requesting domain (e.g. mage casts `magiport`) after `paid`.
