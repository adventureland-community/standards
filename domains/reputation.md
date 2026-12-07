# Domain: `reputation`

**Version:** `0.1.0`  
**Status:** Draft  
**Requires:** [ALS1](../ALS1-CM_Protocol.md)

## Overview

Lightweight peer-to-peer web-of-trust. Because Adventure Land authenticates `e.name` on every CM, vouching works without cryptographic signatures—trust is anchored in who you choose to query.

## Operations

| `op` | Direction | Fields | Reply |
| --- | --- | --- | --- |
| `query` | client → peer | `subject` (character name) | `score` (`subject`, `stance: "trusted"` \| `"neutral"` \| `"avoid"`, `tags?: string[]`, `note?`) |
| `vouch` | peer → peer | `subject`, `stance`, `tags?`, `note?` | *(optional ack)* |
