# Domain: `teleport`

**Version:** `0.1.0`  
**Status:** Draft  
**Requires:** [ALS1](../ALS1-CM_Protocol.md)

## Overview

Standardizes requesting a mage `magiport`. Can be free (public/allies) or paired with [`payments`](payments.md) for paid teleports.

## Operations

| `op` | Direction | Fields | Reply |
| --- | --- | --- | --- |
| `request` | client → mage | `target?: { map, x?, y? }` (omit = mage's current spot) | `accept` (`eta_ms?`, `cost?`) or `meta.nack` (`busy` \| `no_mana` \| `denied`) |
| `ready` | mage → client | `map`, `x`, `y` | *(mage casts `magiport`)* |
