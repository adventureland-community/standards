// Unified ALBP peer client (ALS1 + optional ALS2 registry + info domain preset)
// Drop-in for Adventure Land CODE, or pass custom adapters for ALClient / Node bots.
// Spec: https://github.com/adventureland-community/standards

class AlbpNackError extends Error {
  constructor(reason, about) {
    super(`ALBP nack: ${reason}`);
    this.name = "AlbpNackError";
    this.reason = reason;
    this.about = about;
  }
}

function createAlbp(options = {}) {
  const {
    cooldownMs = 1000,
    timeoutMs = 5000,
    sendCm = (to, msg) => send_cm(to, msg),
    onCm = (fn) => character.on("cm", fn),
    getName = () => character.name,
  } = options;

  let seq = 1;
  const pending = new Map(); // id -> { target, resolve, reject, timer }
  const handlers = new Map(); // "domain.op" -> fn
  const domains = new Set(["meta"]);
  const lastSeen = new Map(); // sender -> timestamp

  const nack = (reason, about) => new AlbpNackError(reason, about);

  const send = (target, domain, op, payload = {}, id) => {
    sendCm(target, {
      proto: "albp",
      v: 1,
      domain,
      op,
      ...(id != null ? { id } : {}),
      ...payload,
    });
  };

  const request = (target, domain, op, payload = {}, customTimeoutMs = timeoutMs) =>
    new Promise((resolve, reject) => {
      const id = `${Date.now().toString(36)}-${seq++}`;
      const timer = setTimeout(() => {
        pending.delete(id);
        reject(new Error(`ALBP timeout (${customTimeoutMs}ms): ${target} ${domain}.${op}`));
      }, customTimeoutMs);

      pending.set(id, { target, resolve, reject, timer });
      send(target, domain, op, payload, id);
    });

  const handle = (domain, op, fn) => {
    domains.add(domain);
    handlers.set(`${domain}.${op}`, fn);
    return api;
  };

  const use = (plugin) => {
    plugin(api);
    return api;
  };

  // Built-in ALS1 meta.hello -> meta.capabilities
  handle("meta", "hello", () => ({
    op: "capabilities",
    character: getName(),
    domains: [...domains],
  }));

  onCm(async (e) => {
    const m = e.message;
    if (!m || m.proto !== "albp") return;

    // 1. Check if this is a reply to a pending outgoing request
    if (m.v === 1 && m.id != null) {
      const entry = pending.get(m.id);
      if (entry && entry.target === e.name) {
        clearTimeout(entry.timer);
        pending.delete(m.id);
        if (m.domain === "meta" && m.op === "nack") {
          return entry.reject(new AlbpNackError(m.reason, m.about));
        }
        return entry.resolve(m);
      }
    }

    // 2. Otherwise treat as an incoming request (rate-limited per sender)
    const now = Date.now();
    if (now - (lastSeen.get(e.name) || 0) < cooldownMs) return;
    lastSeen.set(e.name, now);

    if (m.v !== 1) {
      return send(e.name, "meta", "nack", { reason: "unsupported_version" }, m.id);
    }

    const fn = handlers.get(`${m.domain}.${m.op}`);
    if (!fn) return;

    try {
      const res = await fn(m, e.name);
      if (res != null) {
        const { op: replyOp = m.op, domain: replyDomain = m.domain, ...body } = res;
        send(e.name, replyDomain, replyOp, body, m.id);
      }
    } catch (err) {
      if (err instanceof AlbpNackError) {
        send(
          e.name,
          "meta",
          "nack",
          { reason: err.reason, about: err.about || { domain: m.domain, op: m.op } },
          m.id,
        );
      }
    }
  });

  const api = { send, request, handle, use, nack };
  return api;
}

// --- Built-in preset: `info` domain (info.pos + info.trades) ---

function albpInfoDomain(albp) {
  albp.handle("info", "pos", () => ({
    map: character.map,
    x: Math.round(character.x),
    y: Math.round(character.y),
    server: { region: server.region, id: server.id },
  }));

  albp.handle("info", "trades", (m) => {
    const filter = m.filter;
    const slots = {};
    for (const [slot, item] of Object.entries(character.slots || {})) {
      if (!slot.startsWith("trade") || !item) continue;
      const kind =
        item.giveaway != null ? "giveaway" : item.b ? "buy" : item.want != null ? "swap" : "sell";
      if (filter?.kind && kind !== filter.kind) continue;
      if (filter?.item && item.name !== filter.item) continue;
      if (filter?.min_level != null && (item.level ?? 0) < filter.min_level) continue;
      if (filter?.max_level != null && (item.level ?? 0) > filter.max_level) continue;
      if (filter?.p && item.p !== filter.p) continue;
      slots[slot] = item;
    }
    return {
      map: character.map,
      x: Math.round(character.x),
      y: Math.round(character.y),
      slots,
    };
  });
}

// --- Optional: ALS2 GitHub registry helper ---

async function fetchAlbpRegistry(
  url = "https://raw.githubusercontent.com/adventureland-community/standards/main/registry/index.json",
) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Registry fetch failed: ${res.status}`);
  return res.json();
}

// --- Example usage ---
// const albp = createAlbp().use(albpInfoDomain);
//
// const caps = await albp.request("ExampleMerch", "meta", "hello");
// const pos = await albp.request("ExampleMerch", "info", "pos");
// const sells = await albp.request("ExampleMerch", "info", "trades", { filter: { kind: "sell" } });
