// Codaluna – Denkbilder und Szenen: Der Code im Bild ist der Code der Lektion, in jeder Sprache.
//
//   node --import ./tests/lib/register.mjs --test tests/pictures.test.mjs

import test from "node:test";
import assert from "node:assert/strict";
import course from "/content/courses/season-1.js";
import PICTURES from "/src/pictures/index.js";
import NAMES from "/src/pictures/namen.js";
import SCENES from "/src/scenes/index.js";
import { werkzeug } from "/src/pictures/satz.js";
import { drawPicture } from "/src/js/picture.js";

const LANGS = ["de", "en", "fr", "it", "tr", "es"];
const lessons = course.chapters.flatMap((c) => c.lessons).filter((l) => l.picture);
const load = async (path) => (await import(path)).default;
const unescape = (s) => s.replace(/&(lt|gt|quot|amp);/g, (_, n) => ({ lt: "<", gt: ">", quot: '"', amp: "&" })[n]);
const bare = (code) => code.split("\n").map((l) => l.replace(/\s*#.*$/, "").trimEnd()).filter(Boolean).join("\n");

// Offene und geschlossene Tags zählen: reicht für unsere handgeschriebenen SVGs
function wellFormed(svg) {
  const open = [];
  for (const [, close, name, self] of svg.matchAll(/<(\/?)([a-zA-Z]+)(?:\s[^<>]*?)?(\/?)>/g)) {
    if (close) assert.equal(open.pop(), name, "falsch geschlossen: " + name);
    else if (!self) open.push(name);
  }
  assert.deepEqual(open, []);
  assert.ok(!/undefined|NaN|\$\w/.test(svg), "unersetzter Wert");
  assert.ok(svg.length < 8192, `${svg.length} Zeichen`);
}

test("Denkbilder: jedes Bild gehört zu genau einer Lektion", () => {
  assert.deepEqual(lessons.map((l) => l.picture.id).sort(), Object.keys(PICTURES).sort());
});

for (const lang of LANGS) {
  test(`Denkbilder: Code wie in der Lektion, vollständige Texte (${lang})`, async () => {
    const texts = await load(`/src/i18n/${lang}.js`);
    const overlay = lang === "de" ? {} : await load(`/content/i18n/season-1.${lang}.js`);
    const tr = (key, params) => {
      assert.ok(texts[key], "Text fehlt: " + key);
      const out = texts[key].replace(/\{(\w+)\}/g, (_, k) => {
        assert.notEqual(params[k], undefined, `${key}: {${k}} bleibt leer`);
        return params[k];
      });
      assert.ok(out.length <= 110, `${key}: zu lang für zwei Zeilen (${out.length})`);
      return out;
    };
    for (const l of lessons) {
      const { id, pre = 0, bonus } = l.picture;
      const p = PICTURES[id];
      const o = overlay[l.id] || {};
      const html = bonus ? (o.expert || l.expert).html : o.intro || l.intro;
      const block = unescape([...html.matchAll(/<pre><code>([\s\S]*?)<\/code><\/pre>/g)][pre][1]);
      for (let n = 0; n <= p.ende; n++) {
        const d = drawPicture(id, n, lang, tr);
        wellFormed(d.svg);
        if (p.eigenerCode) continue;
        assert.equal(d.code, bare(block), `${id}, Schritt ${n + 1}: anderer Code als in ${l.id}`);
        // Auch das, was dasteht, ist dieser Code – umbrochen, aber ohne geänderte Zeichen
        const { listing } = p.bild(n, werkzeug({ ...p.namen, ...NAMES[lang][id] }));
        const shown = unescape([...listing.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map((m) => m[1].replace(/<[^>]+>/g, "")).join(""));
        const rest = shown.replace(/\s/g, "").replace(d.code.replace(/\s/g, ""), "");
        assert.ok(rest === "" || rest === "10", `${id}, Schritt ${n + 1}: angezeigt wird „${shown}“`); // 10: Rückgabewert neben dem Code
      }
    }
  });
}

test("Szenen: jeder Hauptbereich hat eine, in beiden Zuständen", () => {
  const used = course.chapters.map((c) => c.region && c.region.scene).filter(Boolean);
  assert.deepEqual(used, Object.keys(SCENES));
  for (const s of Object.values(SCENES)) {
    wellFormed(`<svg>${s.bild(false)}</svg>`);
    wellFormed(`<svg>${s.bild(true)}</svg>`);
    assert.notEqual(s.bild(false), s.bild(true));
  }
});
