# Domain: `party`

**Version:** `0.1.0`  
**Status:** Draft  
**Requires:** [ALS1](../ALS1-CM_Protocol.md)

## Overview

Lightweight context layer on top of Adventure Land's native `send_party_invite` / `send_party_request`. Actual party joins always use the game's native party actions; this domain communicates *why* (target mob/activity, role, open slots).

## Operations

| `op` | Direction | Fields | Reply |
| --- | --- | --- | --- |
| `status` | client → leader | *(none)* | `status` (`open_slots`, `activity?`, `roles_needed?: string[]`, `policy: "open"\|"allies"\|"service"`) |
| `request` | client → leader | `role?: string`, `activity?: string` | `accept` *(followed by native invite)* or `meta.nack` (`full` \| `denied`) |
