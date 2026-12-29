export default {
  id: "variable", ende: 5, takt: 2450, namen: { leben: "leben" },
  bild(n, { text, code, laenge, wort }) {
    const name = wort("leben");
    const schritt = ["start","zuweisung","lesen","rechnen","wechsel","druck"][n];
    const satz = [schritt, n === 5 || n === 2 ? {} : { name }];
    const wert = n >= 4 ? "2" : n ? "3" : "–";
    const schreiben = n === 1 || n === 4;
    const k = laenge("$leben");
    const zeilen = ["$leben = 3", "$leben = $leben - 1", "print($leben)"];
    const teil = n === 5 ? null : schreiben ? [0, k] : [k + 3, n === 0 ? k + 4 : 2*k + 7];
    const rechnung = n < 2 ? "3" : "3 - 1";
    const bild = `
      <path class="db-metall" d="M22 15h101l9 9v69l-9 9H22l-9-9V24z"/>
      <path class="db-leise" d="M14 42h117M31 57v29m83-29v29M31 64h7m-7 14h7m69-14h7m-7 14h7"/>
      ${k > 12 ? '<rect class="db-metall" x="9" y="12" width="148" height="30" rx="4"/>' : ""}
      ${text(k > 12 ? 83 : 72,34,"$leben","db-fett")}
      <rect x="46" y="49" width="52" height="46" rx="6" class="db-glas"/>
      <svg x="47" y="50" width="50" height="44" overflow="hidden">
        <g class="${schreiben ? "db-rolle" : ""}">
          ${schreiben ? text(25,-10,n === 4 ? "3" : "–","db-fett",true,32) : ""}
          ${text(25,34,wert,"db-fett" + (schreiben ? " db-fertig" : ""),true,32)}
        </g>
      </svg>
      ${n === 5 ? `<rect class="db-konsole" x="149" y="41" width="124" height="46" rx="6"/>
        <path class="db-prompt" d="M160 58l6 6-6 6m12 0h8"/>
        ${text(205,72,2,"db-ausgabe db-fett db-druck",true,22)}` : `
      <path class="db-leise" d="M132 50h32l8-8h98M132 78h32l8 8h98"/>
      ${schreiben ? '<path class="db-hier" d="M158 64h-19m7-7-7 7 7 7"/>' : ""}
      ${text(221,71,rechnung,"db-fett" + (schreiben ? "" : " db-hier"),true,21)}
      ${n >= 3 ? text(221,107,"= 2",n === 3 ? "db-hier db-fett" : "db-fertig db-fett",true,18) : ""}`}`;
    return { bild, satz, ...code(134,zeilen,n < 2 ? 0 : n === 5 ? 2 : 1,teil),
      alt: [n === 0 ? "leer" : n === 5 ? "ausgabe" : "wert", n === 0 || n === 5 ? {name} : {name, wert}] };
  }
};
