# Domain: `info`

**Version:** `0.1.0`  
**Status:** Draft  
**Requires:** [ALS1](../ALS1-CM_Protocol.md)

## Overview

Real-time, on-demand queries for character position and posted trade slots—useful when external trackers are stale or you don't want to walk into entity range first.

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
  server: { region: "EU", id: "I" }
}
```

> **Security:** Do **not** include `character.in` (instance ID) in `info.pos` replies—in dungeons/instances, `in` acts as a secret key that allows others to enter your instance.

### `info.trades` — Live posted trade slots

**Request:**
```js
{
  proto: "albp", v: 1, domain: "info", op: "trades", id: "2",
  filter?: {
    kind?: "buy" | "sell" | "swap" | "giveaway",
    item?: string,
    min_level?: number,
    max_level?: number,
    p?: string
  }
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
    trade1: { name: "hpot1", q: 500, price: 200, rid: "ab12" },
    trade2: { name: "coat", level: 7, p: "shiny", stat_type: "int", price: 5_000_000, b: true, rid: "cd34" },
    trade3: { name: "ringofluck", want: { name: "seashell", q: 100 }, rid: "ef56" }
  }
}
```

Each entry in `slots` should be the full native Adventure Land `TradeItemInfo` object from `character.slots` (`trade1`–`trade48`), preserving `rid`, `price`, `b`, `want`, `giveaway`, `list`, `level`, `q`, `p`, `ps`, `stat_type`, `expires`, etc.

Slot `kind` classification:
- `"giveaway"`: `item.giveaway != null`
- `"buy"`: `Boolean(item.b)`
- `"swap"`: `item.want != null` (item-for-item offer)
- `"sell"`: otherwise (gold sale)

## Privacy

Responders may restrict `info.pos` or `info.trades` to allies/allowlists and reply `meta.nack` (`reason: "denied"`) or ignore strangers.
