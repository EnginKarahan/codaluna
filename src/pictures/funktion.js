const zeilen = [
  "def $doppelt(x):",
  "    return x * 2",
  "$ergebnis = $doppelt(5)",
  "print($ergebnis)"
];

export default {
  id: "funktion", ende: 5, takt: 2400, namen: { doppelt: "doppelt", ergebnis: "ergebnis" },
  bild(n, { text, code, wort, laenge }) {
    const [fn, ziel] = ["doppelt", "ergebnis"].map(wort);
    const satz = [["plan",{fn}],["eingang",{}],["produkt",{}],["zurueck",{fn}],
      ["speichern",{ziel}],["druck",{ziel}]][n];
    const zeile = [0,2,1,2,2,3][n];
    const k = laenge("$ergebnis");
    const teil = zeile !== 2 ? null : n === 4 ? [0,k] : [k+3,laenge(zeilen[2])];
    const innen = n === 1 || n === 2;
    const rechts = n >= 4 ? "$ergebnis" : n === 3 ? "$doppelt(5)" : "return";
    const px = laenge("x") + laenge(rechts) > 32 ? 13 : 14;
    const skala = (cx, name, wert, aktiv) => {
      // Bei langen Beschriftungen den Text vom Außenrand abrücken.
      const rand = 4 + laenge(name) * px * .3;
      const mitte = Math.max(rand, Math.min(288 - rand, cx));
      return `
      <g transform="translate(${cx} 65)">
        ${text(mitte - cx,-45,name,"db-fett",true,px)}
        <path class="db-glas" d="M-34 16a38 38 0 1 1 68 0l-9 12h-50z"/>
        <g class="db-leise">
          ${Array.from({ length: 11 }, (_, i) =>
            `<path transform="rotate(${(i-5)*16})" d="M0-33v${i%5 ? 4 : 8}"/>`).join("")}
        </g>
        <g class="${aktiv ? "db-hier" : "db-leise"}">
          <g transform="rotate(${wert === "" ? -80 : (wert-5)*16})">
            <path class="${aktiv && n <= 2 ? (n === 1 ? "db-nadel" : "db-nadel db-weit") : ""}" d="M0-25v22"/>
          </g>
          <circle r="3" class="db-voll"/>
        </g>
        ${text(0,22,wert === "" ? "–" : wert,aktiv ? "db-hier db-fett" : "db-fett",true,20)}
      </g>`;
    };
    const bild = `
      ${skala(62,innen ? "x" : "",innen ? 5 : "", n === 1)}
      ${skala(226,rechts,n >= 2 ? 10 : "",n >= 2 && n <= 4)}
      <path class="db-leise" d="M100 58h13m62 0h13M99 73h14m62 0h14"/>
      <path class="db-metall" d="M113 47h62v36h-62z"/>
      ${text(144,72,"× 2",n === 2 ? "db-hier db-fett" : "db-fett",true,19)}
      ${n === 2 ? '<path class="db-hier db-signal" pathLength="1" d="M101 65h12v18h62V65h12"/>' : ""}
      <rect class="db-konsole" x="13" y="105" width="262" height="33" rx="4"/>
      <path class="db-prompt" d="M24 116l5 5-5 5m10 1h7"/>
      ${n === 5 ? text(64,127,"10","db-ausgabe db-fett db-druck",true,17) : ""}`;
    return { bild, satz, ...code(165, zeilen, zeile, teil, { rueckgabe: n === 3 ? 10 : 0 }),
      alt: [["ruhe",{}],["links",{}],["rechts",{}],["spur",{fn}],["wert",{ziel}],["ausgabe",{}]][n] };
  }
};
