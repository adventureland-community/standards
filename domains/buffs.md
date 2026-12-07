# Domain: `buffs`

**Version:** `0.1.0`  
**Status:** Draft  
**Requires:** [ALS1](../ALS1-CM_Protocol.md)

## Overview

On-demand utility buffs and support skills (`mluck`, `rspeed`, `energize`, `revive`).

## Operations

| `op` | Direction | Fields | Reply |
| --- | --- | --- | --- |
| `request` | client → caster | `skill` (`"mluck"` \| `"rspeed"` \| `"energize"` \| `"revive"`), `where?: { map, x, y }` | `accept` (`eta_ms?`, `cost?`) or `meta.nack` (`busy` \| `no_mana` \| `denied`) |
