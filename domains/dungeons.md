# Domain: `dungeons`

**Version:** `0.1.0`  
**Status:** Draft  
**Requires:** [ALS1](../ALS1-CM_Protocol.md)

## Overview

Coordinates group runs for dungeons, instances, and world bosses (e.g. `crypt`, `winter_instance`, `franky`).

## Operations

| `op` | Direction | Fields | Reply |
| --- | --- | --- | --- |
| `lfg` | host → peer / hub | `activity`, `roles_needed: string[]`, `where?`, `key_holder?` | `join` |
| `join` | client → host | `activity`, `role` (`"tank"` \| `"priest"` \| `"dps"` \| `"any"`), `ready: boolean` | `status` (`accepted` \| `full`) |
| `ready_check` | host → group | `activity`, `timeout_ms` | `ready` (`ok: boolean`) |
