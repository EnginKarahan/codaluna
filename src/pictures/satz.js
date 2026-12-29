// Jede Zeile bleibt ein Textlauf. Schrift und Leerzeichen gelten auch für
// übersetzte Teile. Nur die Unterstreichung braucht die Breite (0,6 em).
export const escapeXml = s => String(s).replace(/[&<>"]/g, c =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

export function werkzeug(namen) {
  const wort = key => namen[key] ?? key;
  const ersetzen = s => s.replace(/\$(\w+)/g, (_, key) => wort(key));
  const laenge = s => Array.from(ersetzen(s)).length;

  function text(x, y, s, klasse = "", mitte = true, px = 14) {
    const inhalt = escapeXml(s).replace(/\$(\w+)/g, (_, key) =>
      `<tspan data-code="${key}">${escapeXml(wort(key))}</tspan>`);
    return `<text x="${x}" y="${y}" class="${klasse}" font-size="${px}" text-anchor="${mitte ? "middle" : "start"}" xml:space="preserve">${inhalt}</text>`;
  }

  // Zu lange Zeilen laufen wie im Editor in der nächsten Reihe weiter (Haken davor), der Code
  // selbst bleibt wortgleich. umbruch: { Zeilennummer: [Stücke, zwischen denen umbrochen werden darf] }
  function code(y, zeilen, aktiv = -1, teil, optionen = {}) {
    const { block, weg, sprung, rueckgabe, umbruch = {} } = optionen;
    const start = [], reihen = [];
    zeilen.forEach((z, i) => {
      start.push(reihen.length);
      const passt = s => laenge(s.trimEnd()) <= 33;
      let reihe = null;
      for (const teil of passt(z) ? [z] : umbruch[i]) {
        if (reihe && passt(reihe.inhalt + teil)) reihe.inhalt += teil;
        else {
          const weiter = !!reihe;
          const rand = weiter ? z.match(/^ */)[0] : "";
          reihe = { i, weiter, inhalt: (weiter && passt(rand + "  " + teil) ? rand + "  " : rand) + teil };
          reihen.push(reihe);
        }
      }
    });
    start.push(reihen.length);
    const px = reihen.some(r => laenge(r.inhalt) > 30) ? 13 : 14;
    const rand = aktiv < 0 ? 11 : 23;
    const x = c => rand + c * px * .6;
    const basis = j => y + j*21 + (rueckgabe != null && j >= start[2] ? 22 : 0);
    const mitte = i => basis(start[i])-5;
    const nach = aktiv + (block ? 3 : 1);
    let listing = "";
    if (aktiv >= 0) {
      const b = mitte(aktiv);
      const h = (start[nach] - start[aktiv])*21;
      listing += `<rect class="db-band" x="5" y="${b-10}" width="278" height="${h}" rx="4"/>`;
      if (!weg && !sprung) listing += `<path class="db-hier db-voll" d="M10 ${b-5}l7 5-7 5z"/>`;
      if (teil) listing += `<path class="db-hier" d="M${x(teil[0])} ${b+9}H${x(teil[1])}"/>`;
    }
    reihen.forEach(({inhalt, i, weiter}, j) => {
      const an = aktiv >= 0 && i >= aktiv && i < nach;
      const tiefe = z => Math.floor((z?.match(/^ */)[0].length || 0)/4);
      const eingerueckt = tiefe(zeilen[i]);
      for (let k=0; k<eingerueckt; k++) {
        const ende = j+1 === start[i+1] && tiefe(zeilen[i+1]) <= k;
        const knick = weg === "zurueck" || rueckgabe ? "v10" : "v21h9";
        listing += `<path class="db-leise" d="M${x(4*k)+6} ${basis(j)-15}${ende ? knick : "v21"}"/>`;
      }
      if (weiter) listing += `<path class="db-leise" d="M${x(inhalt.search(/\S/)-2)+2} ${basis(j)-13}v8h8m-3-3 3 3-3 3"/>`;
      listing += text(rand, basis(j), inhalt, an ? "db-hier db-fett" : "", false, px);
    });

    // Gemeinsame Spur für Rücksprung, Ausstieg und übersprungene Zweige.
    const verbindung = (d, spitze) => `<g class="db-hier db-weg${block ? " db-danach" : ""}">
      <path class="db-signal" pathLength="1" d="${d}"/><path d="${spitze}"/></g>`;
    if (weg || sprung) {
      const [von, bis] = sprung || (weg === "aus" ? [1,4] : [zeilen.length-2,1]);
      const a = mitte(von);
      const b = bis === zeilen.length ? a + 23 + (start[bis]-start[von]-1)*21 : mitte(bis);
      const dir = b > a ? 1 : -1;
      const links = zeilen[von].startsWith("    ") ? 48 : 18;
      const rechts = zeilen[bis]?.startsWith("    ") ? 48 : 18;
      const d = `M${links} ${a}H14q-5 0-5 ${dir*5}V${b-dir*5}q0 ${dir*5} 5 ${dir*5}H${rechts}`;
      listing += verbindung(d, `M${rechts-4} ${b-4}l5 4-5 4`);
    }
    if (rueckgabe) {
      const via = mitte(2)-23;
      const bis = x((teil[0]+teil[1])/2);
      listing += verbindung(`M49 ${mitte(1)}H15q-6 0-6 6V${via-6}q0 6 6 6H29M55 ${via}H${bis-6}q6 0 6 6v7`,
        `M${bis-4} ${via+9}l4 4 4-4`) + text(42,via+5,rueckgabe,"db-hier db-fett");
    }
    const extra = sprung?.[1] === zeilen.length ? 18 : 0;
    return { listing, quelle: zeilen.map(ersetzen).join("\n"), hoehe: basis(reihen.length-1)+16+extra };
  }
  return { text, code, laenge, wort, ersetzen };
}
