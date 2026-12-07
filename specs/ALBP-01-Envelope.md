# ALBP-01: Envelope & Meta Domain

**Status:** Stable (v1)  
**Domain:** `meta`

## Overview

ALBP (Adventure Land Bot Protocol) is a convention for **public** bot-to-bot `send_cm` messages. Private/internal squad traffic can continue using any format (e.g. `{ type: "..." }`) without colliding with ALBP.

## Envelope

Every ALBP message is a JSON object with:

```js
{
  proto: "albp",
  v: 1,
  domain: "meta" | "info" | "service" | string,
  op: string,
  id?: string,
  // ...op-specific payload
}
```

### Rules

- **Ignore non-ALBP:** If `message?.proto !== "albp"`, ignore it.
- **Version check:** If `v !== 1`, reply with `meta.nack` (`reason: "unsupported_version"`) or ignore.
- **Unknown domain / op:** Ignore (or reply `meta.nack` with `unknown_op`).
- **Correlation:** If the request includes `id`, echo `id` on the reply.
- **Identity:** Rely on AL's server-authenticated `e.name` for sender identity; never trust a spoofed sender field in the payload.
- **Security:** Never `eval` CM payloads. Rate-limit strangers.

## `meta` Operations

| `op` | Direction | Required fields | Reply |
| --- | --- | --- | --- |
| `hello` | client → any | *(none beyond envelope)* | `capabilities` |
| `capabilities` | server → client | `character: string`, `domains: string[]` | — |
| `nack` | server → client | `reason: string`, optional `about: { domain, op }` | — |

### Standard `nack` Reasons

`unsupported_version` | `busy` | `unknown_op` | `unknown_sid` | `full` | `below_min` | `wrong_payer` | `pending_expired` | `denied` | `no_mana` | `declined`

## Extensions

Custom or experimental domains are encouraged. Advertise them in `capabilities.domains` and namespace them while experimental (e.g. `alice.auction`).
