// Drop-in Adventure Land CODE snippet for ALBP (ALS1 + info domain)
// Answers: meta.hello, info.pos, info.trades
// Spec: https://github.com/adventureland-community/standards

const ALBP_DOMAINS = ["meta", "info"];
const ALBP_COOLDOWN_MS = 1000; // per-sender rate limit
const _albpLastSeen = new Map();

function getTradeSlots(filter) {
  const slots = {};
  for (const [slot, item] of Object.entries(character.slots || {})) {
    if (!slot.startsWith("trade") || !item) continue;
    if (filter?.side === "buy" && !item.b) continue;
    if (filter?.side === "sell" && item.b) continue;
    if (filter?.item && item.name !== filter.item) continue;
    slots[slot] = {
      name: item.name,
      ...(item.level != null ? { level: item.level } : {}),
      ...(item.q != null ? { q: item.q } : {}),
      price: item.price,
      b: Boolean(item.b),
    };
  }
  return slots;
}

character.on("cm", (e) => {
  const m = e.message;
  if (!m || m.proto !== "albp") return;

  const now = Date.now();
  if (now - (_albpLastSeen.get(e.name) || 0) < ALBP_COOLDOWN_MS) return;
  _albpLastSeen.set(e.name, now);

  if (m.v !== 1) {
    return send_cm(e.name, {
      proto: "albp",
      v: 1,
      domain: "meta",
      op: "nack",
      ...(m.id != null ? { id: m.id } : {}),
      reason: "unsupported_version",
    });
  }

  const reply = (domain, op, payload) =>
    send_cm(e.name, {
      proto: "albp",
      v: 1,
      domain,
      op,
      ...(m.id != null ? { id: m.id } : {}),
      ...payload,
    });

  if (m.domain === "meta" && m.op === "hello") {
    return reply("meta", "capabilities", {
      character: character.name,
      domains: ALBP_DOMAINS,
    });
  }

  if (m.domain === "info" && m.op === "pos") {
    return reply("info", "pos", {
      map: character.map,
      x: Math.round(character.x),
      y: Math.round(character.y),
      server: `${server.region} ${server.id}`,
      ...(character.in ? { in: character.in } : {}),
    });
  }

  if (m.domain === "info" && m.op === "trades") {
    return reply("info", "trades", {
      map: character.map,
      x: Math.round(character.x),
      y: Math.round(character.y),
      slots: getTradeSlots(m.filter),
    });
  }
});
