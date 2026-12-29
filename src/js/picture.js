// Codaluna – Denkbilder: zeigen neben dem Code, was zwischen zwei Ausgaben passiert.
//
// Ein Bild ersetzt den Codeblock der Lektion, der Code darin ist derselbe (geprüft in
// tests/pictures.test.mjs, in allen Sprachen). Bewegung gibt es nur auf Knopfdruck, jeder
// Schritt ist auch als Standbild verständlich.
//
// Lektion: picture: { id, pre?: Stelle des <pre> (ab 0), bonus?: true, wenn es im Bonus steht }
// Bild (src/pictures/<id>.js): { id, ende: letzter Schritt (0 = Standbild), takt: ms je Schritt,
//   namen: Wörter im Code, die je Sprache anders heißen, eigenerCode?: true (steht zusätzlich
//   am Ende der Erklärung), bild(n, werkzeug) -> { bild, listing, quelle, hoehe, satz, alt } }
// Texte: "pic.<id>.<schlüssel>" in src/i18n, Namen je Sprache in src/pictures/namen.js.

import { t, getLocale } from "/src/js/i18n.js";
import { icon } from "/src/js/icons.js";
import PICTURES from "/src/pictures/index.js";
import NAMES from "/src/pictures/namen.js";
import { escapeXml, werkzeug } from "/src/pictures/satz.js";

const steps = new Map(); // zuletzt gezeigter Schritt je Bild: Die Lektion wird oft neu gezeichnet
let stopOther = null; // hält das Bild an, das gerade läuft

// Ein Schritt als SVG samt Bildunterschrift. Ohne DOM, auch für die Tests.
export function drawPicture(id, step, locale = getLocale(), tr = t) {
  const p = PICTURES[id];
  const n = Math.max(0, Math.min(p.ende, step));
  const names = { ...p.namen, ...((NAMES[locale] || {})[id] || {}) };
  const { bild, listing = "", quelle, hoehe, satz, alt } = p.bild(n, werkzeug(names));
  const say = ([key, values]) => tr(`pic.${id}.${key}`, values || {});
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" class="pic-svg" viewBox="0 0 ${p.breite || 288} ${hoehe}" role="img"
    aria-label="${escapeXml(say(alt))}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"
    stroke-linejoin="round">${bild}${listing}</svg>`;
  return { n, svg, code: quelle, caption: say(satz) };
}

// Setzt das Bild der Lektion ein. onTry(code) führt den Code in der Konsole aus.
export function mountPicture(pane, { id, pre = 0, bonus = false }, onTry) {
  const p = PICTURES[id];
  const blocks = [...pane.querySelectorAll(".lesson-body pre")].filter((x) => !!x.closest(".expert-body") === bonus);
  const fig = document.createElement("figure");
  fig.className = "picture";
  let code = null;
  if (p.eigenerCode) pane.querySelector(".task").before(fig);
  else {
    code = blocks[pre].querySelector("code").textContent; // mit den Kommentaren der Lektion
    blocks[pre].replaceWith(fig);
  }
  fig.innerHTML = `<div class="pic-frame"></div>
    <div class="pic-keys">
      <button type="button" class="try-btn pic-try" title="${t("try.title")}">${icon("play", { size: 14 })} ${t("try.btn")}</button>
      ${
        p.ende
          ? `<button type="button" class="try-btn pic-play"></button>
      <button type="button" class="pic-step" data-step="-1" aria-label="${t("pic.back")}">${icon("arrowLeft")}</button>
      <button type="button" class="pic-step" data-step="1" aria-label="${t("pic.next")}">${icon("arrowRight")}</button>`
          : ""
      }
    </div>
    <figcaption>${p.ende ? '<span class="pic-count"></span>' : ""}<span class="pic-text" role="status"></span></figcaption>`;
  const frame = fig.querySelector(".pic-frame");
  const play = fig.querySelector(".pic-play");
  let now = 0;
  let timer = 0;

  function show(n, forward = false) {
    const d = drawPicture(id, n);
    now = d.n;
    steps.set(id, now);
    frame.classList.toggle("pic-forward", forward); // Bewegung nur beim Schritt nach vorn
    frame.innerHTML = d.svg;
    fig.querySelector(".pic-text").textContent = d.caption;
    if (p.eigenerCode) code = d.code;
    if (!p.ende) return;
    fig.querySelector(".pic-count").textContent = `${now + 1}/${p.ende + 1}`;
    for (const b of fig.querySelectorAll(".pic-step")) {
      b.setAttribute("aria-disabled", String(now === (b.dataset.step < 0 ? 0 : p.ende)));
    }
    if (!timer || now === p.ende) stop();
  }
  function stop() {
    clearTimeout(timer);
    timer = 0;
    if (stopOther === stop) stopOther = null;
    play.innerHTML = `${icon("repeat", { size: 16 })} ${t(now === p.ende ? "pic.again" : "pic.play")}`;
  }
  function tick() {
    timer = setTimeout(() => {
      if (!fig.isConnected || document.hidden) return stop();
      show(now + 1, true);
      if (now < p.ende) tick();
    }, p.takt || 2000);
  }

  show(steps.get(id) || 0);
  fig.querySelector(".pic-try").onclick = () => {
    if (stopOther) stopOther();
    onTry(code);
  };
  if (!p.ende) return;
  play.onclick = () => {
    if (timer) return stop();
    if (stopOther) stopOther();
    if (now === p.ende) show(0);
    stopOther = stop;
    play.innerHTML = `${icon("stop", { size: 16 })} ${t("pic.pause")}`;
    tick();
  };
  for (const b of fig.querySelectorAll(".pic-step")) {
    b.onclick = () => {
      const to = now + Number(b.dataset.step);
      if (to < 0 || to > p.ende) return;
      stop();
      show(to, to > now);
    };
  }
}
