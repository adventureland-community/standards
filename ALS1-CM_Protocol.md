# ALS1: CM Protocol (ALBP)

**Version:** `1.0.0`  
**Status:** Stable  
**Domain:** `meta`

## Overview

ALS1 defines the base envelope and `meta` handshake for **public** bot-to-bot `send_cm` traffic in Adventure Land (codename **ALBP**). Private/internal squad traffic can use any other format (e.g. `{ type: "..." }`) without colliding.

## Envelope

Every ALBP message is a JSON object:

```js
{
  proto: "albp",
  v: 1,
  domain: "meta" | string,
  op: string,
  id?: string
  // ...op-specific payload
}
```

### Rules

- **Ignore non-ALBP:** If `message?.proto !== "albp"`, ignore it.
- **Version check:** If `v !== 1`, reply with `meta.nack` (`reason: "unsupported_version"`) or ignore.
- **Unknown domain / op:** Ignore (or reply `meta.nack` with `unknown_op`).
- **Correlation:** If a request includes `id`, echo `id` on the reply.
- **Identity:** Always use Adventure Land's server-authenticated `e.name` as the sender; never trust a spoofed sender field in the payload.
- **Security:** Never `eval` CM payloads. Rate-limit strangers.

## `meta` Operations

| `op` | Direction | Required fields | Reply |
| --- | --- | --- | --- |
| `hello` | client → any | *(none beyond envelope)* | `capabilities` |
| `capabilities` | server → client | `character: string`, `domains: string[]` | — |
| `nack` | server → client | `reason: string`, optional `about: { domain, op }` | — |

### Standard `nack` Reasons

`unsupported_version` | `busy` | `unknown_op` | `unknown_sid` | `full` | `below_min` | `wrong_payer` | `pending_expired` | `denied` | `no_mana` | `declined`

## Naming & Extensions

- Registered domains live as `domains/<name>.md` in this repository.
- Private or in-development domains **must** be prefixed with `x-` (e.g. `x-auction`) to avoid collisions until registered via PR.
