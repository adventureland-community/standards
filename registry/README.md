# ALBP Service Registry

This folder acts as a lightweight, PR-managed directory of players and bots that speak ALBP.

## How it works

1. **Providers** open a PR adding `registry/<handle>.json` listing their characters, servers, and supported ALBP domains.
2. **Bots** fetch `registry/index.json` (or individual files) from raw GitHub at startup/periodically to discover who offers `tp`, `info.trades`, `service`, `coop`, etc.
3. **Live state** (current position, open trade slots, active service capacity, prices) is always queried in-game via `send_cm` — this registry is only for *discovery*.

## Manifest Format

See [`example.json`](example.json):

```json
{
  "handle": "example",
  "proto": "albp",
  "v": 1,
  "servers": ["EU I", "US I"],
  "characters": [
    {
      "name": "ExampleMerch",
      "class": "merchant",
      "domains": ["meta", "info", "trade", "buff"],
      "notes": "Public mluck & live trade queries"
    },
    {
      "name": "ExampleMage",
      "class": "mage",
      "domains": ["meta", "tp", "info"],
      "notes": "Free TP for allies, paid TP via service catalog"
    }
  ]
}
```

## Planned Automation

- GitHub Action to validate PR JSON files against a JSON Schema.
- Auto-build `registry/index.json` on merge so bots only need a single HTTP GET (no GitHub API rate limits).
