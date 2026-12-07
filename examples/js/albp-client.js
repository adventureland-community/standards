// Minimal Adventure Land CODE client snippet for querying ALBP peers
// Spec: https://github.com/adventureland-community/standards

let _albpSeq = 1;
const albpSend = (target, domain, op, payload = {}) => {
  const id = String(_albpSeq++);
  send_cm(target, { proto: "albp", v: 1, domain, op, id, ...payload });
  return id;
};

// Example queries:
// albpSend("ExampleMerch", "meta", "hello");
// albpSend("ExampleMerch", "info", "pos");
// albpSend("ExampleMerch", "info", "trades", { filter: { side: "sell" } });

character.on("cm", (e) => {
  const m = e.message;
  if (!m || m.proto !== "albp" || m.v !== 1) return;

  if (m.domain === "meta" && m.op === "capabilities") {
    game_log(`[ALBP] ${e.name} supports: ${m.domains.join(", ")}`);
  } else if (m.domain === "info" && m.op === "pos") {
    game_log(`[ALBP] ${e.name} is at ${m.map} (${m.x}, ${m.y}) on ${m.server.region} ${m.server.id}`);
  } else if (m.domain === "info" && m.op === "trades") {
    game_log(`[ALBP] ${e.name} has ${Object.keys(m.slots || {}).length} trade slot(s)`);
  }
});

// Optional: discover peers from the ALS2 GitHub registry
async function fetchAlbpRegistry() {
  const url =
    "https://raw.githubusercontent.com/adventureland-community/standards/main/registry/index.json";
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Registry fetch failed: ${res.status}`);
  return res.json(); // { generated_at, providers: [...] }
}
