# ALS2: Service Registry

**Version:** `0.1.0`  
**Status:** Draft

## Overview

Unlike Screeps (which has readable public memory segments), Adventure Land has no passive global bulletin board. ALS2 defines a lightweight, GitHub-hosted discovery directory (`registry/`) so players can advertise ALBP-capable characters via Pull Request.

Bots fetch a single compiled `registry/index.json` over HTTP to discover peers, then query live state (positions, trades, availability) directly in-game via `send_cm` (`ALS1`).

## Provider Manifest (`registry/<handle>.json`)

Validated against [registry/schema.json](registry/schema.json):

```json
{
  "handle": "example",
  "proto": "albp",
  "v": 1,
  "servers": ["EU I"],
  "characters": [
    {
      "name": "ExampleMerch",
      "class": "merchant",
      "domains": ["meta", "info", "trade", "buffs"],
      "notes": "Public mluck and real-time trade slot queries"
    }
  ]
}
```

## Compiled Index (`registry/index.json`)

Automatically rebuilt on merge by `.github/workflows/registry.yml`:

```json
{
  "generated_at": "2026-12-07T00:00:00.000Z",
  "providers": [ /* array of validated provider manifests */ ]
}
```

Bots should cache `index.json` (e.g. fetch once on startup or hourly) and never rely on it for live state—always confirm online/availability via `send_cm`.
