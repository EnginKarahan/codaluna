// Codaluna – nach dem Hochladen: Liegt auf dem Server genau das, was hier liegt?
//
//   node tools/check-live.mjs https://codaluna.ethos-polis.info
//
// Fehlt nur eine Datei der CORE-Liste, installiert sich der Service Worker nicht, und die App läuft
// nicht offline – ohne sichtbaren Fehler. Deshalb wird jede Datei aus CORE und VENDOR (sw.js) geladen
// und mit der lokalen verglichen, dazu sw.js selbst und die nötigen Header. Exit 1 bei Abweichungen.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const base = (process.argv[2] || "").replace(/\/+$/, "");
if (!/^https?:\/\//.test(base)) {
  console.error("Aufruf: node tools/check-live.mjs https://…");
  process.exit(2);
}

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const sw = readFileSync(join(ROOT, "sw.js"), "utf8");
const list = (name) => {
  const block = sw.match(new RegExp(`const ${name} = \\[([\\s\\S]*?)\\];`));
  if (!block) throw new Error(`${name}-Liste in sw.js nicht gefunden`);
  return [...block[1].matchAll(/^\s*"([^"]+)"/gm)].map((m) => m[1]);
};
const HEADERS = {
  "cross-origin-opener-policy": /^same-origin$/,
  "cross-origin-embedder-policy": /^require-corp$/,
  "content-security-policy": /script-src 'self'/,
};

const urls = ["/sw.js", ...list("CORE"), ...list("VENDOR")];
const problems = [];

async function check(url) {
  const res = await fetch(base + url, { cache: "no-store", redirect: "manual" });
  if (res.status !== 200) return problems.push(`${url}: HTTP ${res.status}`);
  const live = Buffer.from(await res.arrayBuffer());
  const local = readFileSync(join(ROOT, url === "/" ? "index.html" : url.slice(1)));
  if (!live.equals(local)) problems.push(`${url}: Inhalt weicht ab (live ${live.length} Bytes, lokal ${local.length})`);
  for (const [name, want] of Object.entries(HEADERS)) {
    if (!want.test(res.headers.get(name) || "")) problems.push(`${url}: Header ${name} fehlt oder ist falsch`);
  }
}

// Höchstens sechs Abrufe gleichzeitig, wie ein Browser
const queue = [...urls];
await Promise.all(
  Array.from({ length: 6 }, async () => {
    for (let url; (url = queue.shift()); ) await check(url).catch((e) => problems.push(`${url}: ${e.message}`));
  })
);

if (problems.length) {
  console.log(problems.sort().map((p) => "✗ " + p).join("\n"));
  console.log(`\n${problems.length} Abweichungen bei ${urls.length} Dateien.`);
  process.exit(1);
}
console.log(`Alle ${urls.length} Dateien liegen live wie hier, Header stimmen. ✓`);
