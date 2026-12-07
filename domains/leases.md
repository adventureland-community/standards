# Domain: `leases`

**Version:** `0.1.0`  
**Status:** Draft  
**Requires:** [ALS1](../ALS1-CM_Protocol.md)

## Overview

Standardizes advertising, subscribing to, and metering **time-based** bot services (e.g. paid farm party slots, hired utility characters).

For flat-fee one-shot services, see [`payments`](payments.md).

## Operations

| `op` | Direction | Required fields | Notes |
| --- | --- | --- | --- |
| `catalog` | client asks **or** server pushes | *(none on request)* | Server replies with available lease offers |
| `subscribe` | client → provider | `sid`, `payer`, `consumer` | Optional `intent_ms`. Does **not** move gold |
| `status` | provider → client | `sid`, `phase` (`"pending"` \| `"active"`) | Includes `pay_to`, `host`, and `lease` when active |
| `warn` | provider → client | `sid`, `remaining_ms` | Sent before lease expiry |
| `end` | provider → client | `sid`, `reason` | Sent when lease ends/expires |

Rejects use `meta.nack` only.

## Flow

1. `meta.hello` → `meta.capabilities` (includes `"leases"`)
2. `leases.catalog` → catalog reply
3. `leases.subscribe` → `leases.status` (`phase: "pending"`)
4. Buyer sends gold: `send_gold(roles.pay_to, amount)`
5. Provider replies `leases.status` (`phase: "active"`) and begins fulfillment in the relevant domain (e.g. [`party`](party.md))
6. Provider sends `leases.warn` before expiry, then `leases.end` when done.

## Catalog Body Example

```js
{
  proto: "albp", v: 1, domain: "leases", op: "catalog", id: "2",
  provider: "FarmHost",
  roles: { pay_to: "MerchBot", host: "FarmHost" },
  offers: [{
    sid: "party.bscorp",
    kind: "party_time",
    title: "Bscorp farm party slot",
    where: { map: "spider" },
    pricing: { model: "gold_per_minute", gold_per_minute: 50_000, min_minutes: 5 },
    capacity: { max: 3, open: 2 },
    open: true,
    pending_window_ms: 120_000,
    warns_at_ms: [300_000, 60_000]
  }]
}
```

## Rules

- Gold counts only after a matching `subscribe` within `pending_window_ms` (default 120s).
- `payer` may differ from `consumer`.
- Lease starts on gold receipt; the same `payer` can top up an active lease.
- Disconnects do not pause the lease timer; provider aborts send `end` (no auto-refund).
