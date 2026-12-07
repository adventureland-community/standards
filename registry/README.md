# ALBP Service Registry

This folder is an **optional**, PR-managed directory of players and bots that speak ALBP.

## How it works

1. **Providers** commit their own `registry/players/<handle>.json` via PR listing their characters, servers, and supported ALBP domains. Updating later is just editing your own file.
2. **Bots** fetch `registry/index.json` (or individual files) from raw GitHub at startup/periodically as a discovery hint for who implements what.
3. **Live `send_cm` is always the source of truth** — bots don't need to be listed here to speak ALBP, and live capabilities (`meta.hello`), positions, trades, and service availability are always queried directly in-game.

## Manifest Format

See [`players/example.json`](players/example.json):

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
