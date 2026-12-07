# Domain: `trade`

**Version:** `0.1.0`  
**Status:** Draft  
**Requires:** [ALS1](../ALS1-CM_Protocol.md)

## Overview

Coordinates in-game meetups between players and merchants for buying, selling, or item handoffs.

## Operations

| `op` | Direction | Fields | Reply |
| --- | --- | --- | --- |
| `meet` | client → merchant | `where: { map, x?, y? }`, optional `want` / `offer` (`{ item, level?, q?, price? }`), `ttl_ms?` | `meet_ack` (`accepted`, `eta_ms?`, `where`) or `meta.nack` (`busy` \| `declined`) |
| `arrived` | either → other | `where: { map, x, y }` | — |
