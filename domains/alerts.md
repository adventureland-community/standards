# Domain: `alerts`

**Version:** `0.1.0`  
**Status:** Draft  
**Requires:** [ALS1](../ALS1-CM_Protocol.md)

## Overview

One-way boss and world event pings from scouts to subscribers or allies.

## Operations

| `op` | Direction | Fields | Notes |
| --- | --- | --- | --- |
| `event` | scout → subscriber | `kind` (`"boss"` \| `"event"`), `id` (e.g. `"pinkgoo"`, `"snowman"`, `"franky"`), `where: { map, x, y, server }`, `hp_pct?` | One-way push; opt-in via `service` or allowlist |
