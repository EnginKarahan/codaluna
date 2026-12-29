// Codaluna – Konsole: Programmausgabe, Eingabezeile für input() und Ergebnis-Karten.
// Ausgabe wird gesammelt und höchstens einmal pro Frame in den DOM geschrieben,
// damit auch Programme mit sehr viel Ausgabe die Oberfläche nicht einfrieren.

const KIND_CLASS = { o: "", p: "", e: "err", in: "in", info: "info" };

const CARD_PEEK = 84; // so viel einer Ergebnis-Karte soll unter der Bühne zu sehen sein (px)
const MIN_PICTURE = 90; // kleiner wird das Bild der Bühne nicht (px)
const STAGE_GAP = 6;

export function createConsole({ out, inputRow, inputField }) {
  let queue = [];
  let frame = 0;
  let last = null; // zuletzt beschriebener Span {node, kind}

  const nearBottom = () => out.scrollHeight - out.scrollTop - out.clientHeight < 64;

  function removePlaceholder() {
    const ph = out.querySelector(":scope > .placeholder");
    if (ph) ph.remove();
  }

  function render() {
    frame = 0;
    if (!queue.length) return;
    const stick = nearBottom();
    removePlaceholder();
    for (const [text, kind] of queue) {
      if (last && last.kind === kind && last.node.isConnected && last.node.firstChild) {
        last.node.firstChild.appendData(text);
      } else {
        const span = document.createElement("span");
        if (KIND_CLASS[kind]) span.className = KIND_CLASS[kind];
        span.textContent = text;
        out.appendChild(span);
        last = { node: span, kind };
      }
    }
    queue = [];
    if (stick) out.scrollTop = out.scrollHeight;
  }

  function write(text, kind = "o") {
    if (!text) return;
    queue.push([String(text), kind]);
    if (!frame) frame = requestAnimationFrame(render);
  }

  function flushNow() {
    if (frame) cancelAnimationFrame(frame);
    render();
  }

  function clear() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    queue = [];
    last = null;
    out.textContent = "";
  }

  function placeholder(text) {
    clear();
    const ph = document.createElement("span");
    ph.className = "placeholder";
    ph.textContent = text;
    out.appendChild(ph);
  }

  // Karte (Fehler, Erfolg, Hinweis) unter die Ausgabe hängen.
  function append(node) {
    flushNow();
    removePlaceholder();
    // Karte beginnt immer in einer neuen Zeile
    if (out.lastChild && out.lastChild.nodeType === 1 && out.lastChild.tagName === "SPAN") {
      const txt = out.lastChild.textContent;
      if (txt && !txt.endsWith("\n")) write("\n");
      flushNow();
    }
    out.appendChild(node);
    last = null;
    out.scrollTop = out.scrollHeight;
  }

  // Sorgt dafür, dass der Anfang einer Karte sichtbar ist (z. B. "Geschafft!"),
  // auch wenn danach noch weitere Karten angehängt wurden.
  function reveal(node) {
    flushNow();
    const stage = [...out.querySelectorAll(":scope > .stage-card")].pop();
    if (stage && showStageWith(stage, node && node.isConnected ? node : null)) return;
    if (!node || !node.isConnected) return;
    const top = node.getBoundingClientRect().top - out.getBoundingClientRect().top;
    if (top < 0) out.scrollTop += top - 8;
  }

  // Eisfeld oder Bildschirm bleibt neben dem Ergebnis sichtbar: Bild so weit verkleinern, dass
  // der Anfang der Karte (Titel und erste Zeile) noch darunter passt. false, wenn das nicht geht.
  function showStageWith(stage, card) {
    if (card && !(stage.compareDocumentPosition(card) & Node.DOCUMENT_POSITION_FOLLOWING)) return false;
    const top = stage.getBoundingClientRect().top;
    const end = card
      ? card.getBoundingClientRect().top + Math.min(card.offsetHeight, CARD_PEEK)
      : out.lastElementChild.getBoundingClientRect().bottom;
    const pictures = [...stage.querySelectorAll("canvas")].filter((c) => !c.hidden);
    const height = pictures.reduce((sum, c) => sum + c.offsetHeight, 0);
    const tooMuch = end - top + 2 * STAGE_GAP - out.clientHeight;
    if (tooMuch > 0) {
      const scale = (height - tooMuch) / height;
      if (height - tooMuch < MIN_PICTURE * pictures.length) return false;
      for (const c of pictures) c.style.width = Math.floor(c.offsetWidth * scale) + "px";
    }
    out.scrollTop += stage.getBoundingClientRect().top - out.getBoundingClientRect().top - STAGE_GAP;
    return true;
  }

  function showInput() {
    inputRow.classList.add("show");
    inputField.value = "";
    inputField.focus({ preventScroll: false });
    out.scrollTop = out.scrollHeight;
  }

  function hideInput() {
    inputRow.classList.remove("show");
  }

  return { write, flushNow, clear, placeholder, append, reveal, showInput, hideInput };
}
