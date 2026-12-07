# ALBP-02: Real-Time Info Domain

**Status:** Draft  
**Domain:** `info`

## Overview

Allows bots to request live, real-time character state over `send_cm` without walking into entity range or relying on potentially stale external trackers.

## Operations

### `info.pos` — Current position & map

**Request:**
```js
{ proto: "albp", v: 1, domain: "info", op: "pos", id: "1" }
```

**Reply:**
```js
{
  proto: "albp", v: 1, domain: "info", op: "pos", id: "1",
  map: "main",
  x: -120,
  y: 45,
  server: "EU I",
  in?: "main" // instance id when applicable
}
```

### `info.trades` — Live posted trade slots

**Request:**
```js
{
  proto: "albp", v: 1, domain: "info", op: "trades", id: "2",
  filter?: { side?: "buy" | "sell", item?: string }
}
```

**Reply:**
```js
{
  proto: "albp", v: 1, domain: "info", op: "trades", id: "2",
  map: "main",
  x: -120,
  y: 45,
  slots: {
    trade1: { name: "hpot1", q: 500, price: 200, b: false },
    trade2: { name: "coat", level: 7, price: 5_000_000, b: true }
  }
}
```

## Privacy & Rate Limiting

Responders may restrict `info.pos` or `info.trades` to allies/allowlists and reply with `meta.nack` (`reason: "denied"`) or ignore unauthorized requests.
