// Promise-based Adventure Land CODE client for ALBP (ALS1)
// Spec: https://github.com/adventureland-community/standards

let _albpSeq = 1;
const _albpPending = new Map(); // id -> { target, resolve, reject, timer }

character.on("cm", (e) => {
  const m = e.message;
  if (!m || m.proto !== "albp" || m.v !== 1 || m.id == null) return;

  const entry = _albpPending.get(m.id);
  if (!entry || entry.target !== e.name) return;

  clearTimeout(entry.timer);
  _albpPending.delete(m.id);

  if (m.domain === "meta" && m.op === "nack") {
    const err = new Error(`ALBP nack from ${e.name}: ${m.reason}`);
    err.reason = m.reason;
    err.about = m.about;
    return entry.reject(err);
  }

  entry.resolve(m);
});

/**
 * Send an ALBP request and await the correlated reply (matched by sender + id).
 * Rejects on timeout or `meta.nack`.
 */
function albpRequest(target, domain, op, payload = {}, timeoutMs = 5000) {
  return new Promise((resolve, reject) => {
    const id = `${Date.now().toString(36)}-${_albpSeq++}`;
    const timer = setTimeout(() => {
      _albpPending.delete(id);
      reject(new Error(`ALBP timeout (${timeoutMs}ms): ${target} ${domain}.${op}`));
    }, timeoutMs);

    _albpPending.set(id, { target, resolve, reject, timer });
    send_cm(target, { proto: "albp", v: 1, domain, op, id, ...payload });
  });
}

// Example usage:
// async function checkMerchant(name) {
//   const caps = await albpRequest(name, "meta", "hello");
//   if (caps.domains.includes("info")) {
//     const pos = await albpRequest(name, "info", "pos");
//     const trades = await albpRequest(name, "info", "trades", { filter: { side: "sell" } });
//     game_log(`${name} at ${pos.map} (${pos.x}, ${pos.y}) — ${Object.keys(trades.slots).length} sells`);
//   }
// }

// Optional: discover peers from the ALS2 GitHub registry
async function fetchAlbpRegistry() {
  const url =
    "https://raw.githubusercontent.com/adventureland-community/standards/main/registry/index.json";
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Registry fetch failed: ${res.status}`);
  return res.json(); // { generated_at, providers: [...] }
}
