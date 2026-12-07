# Domain: `service`

**Version:** `1.0.0`  
**Status:** Stable  
**Requires:** [ALS1](../ALS1-CM_Protocol.md)

## Overview

Standardizes advertising, subscribing to, and metering paid or capacity-limited bot services (e.g. farm party slots, hired utility characters, paid mage TPs).

## Operations

| `op` | Direction | Required fields | Notes |
| --- | --- | --- | --- |
| `catalog` | client asks **or** server pushes | *(none on request)* | Server replies with catalog body |
| `subscribe` | client → provider | `sid`, `payer`, `consumer` | Optional `intent_ms`. Does **not** move gold |
| `status` | provider → client | `sid`, `phase` (`"pending"` \| `"active"`) | Includes `pay_to`, `host`, `lease` when active |
| `warn` | provider → client | `sid`, `remaining_ms` | Sent before lease expiry |
| `end` | provider → client | `sid`, `reason` | Sent when lease ends/expires |

Rejects use `meta.nack` only.

## Flow

1. `meta.hello` → `meta.capabilities` (includes `"service"`)
2. `service.catalog` → catalog reply
3. `service.subscribe` → `service.status` (`phase: "pending"`)
4. Buyer sends gold: `send_gold(roles.pay_to, amount)`
5. Provider replies `service.status` (`phase: "active"`) + fulfills (e.g. native `send_party_invite(consumer)`)
6. Provider sends `service.warn` before expiry, then `service.end` when done.

## Catalog Body Example

```js
{
  proto: "albp", v: 1, domain: "service", op: "catalog", id: "2",
  provider: "FarmHost",
  roles: { pay_to: "MerchBot", host: "FarmHost" },
  services: [{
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
- Lease starts on gold receipt; same `payer` can top up an active lease.
- Disconnects do not pause the lease timer; provider aborts send `end` (no auto-refund).
- Party admission uses native `send_party_invite` / `accept_party_invite` gated by the local active lease.
