const zeilen = [
  "$zahl = 3",
  "while $zahl > 0:",
  "    print($zahl)",
  "    $zahl = $zahl - 1",
  'print("$los")'
];

export default {
  id: "while-schleife", ende: 11, takt: 2000, namen: { zahl: "zahl", los: "Los!" },
  bild(n, { text, code, wort }) {
    const z = 3 - Math.min(3, Math.floor(n / 3));
    const zeile = n === 0 ? 0 : n === 11 ? 4 : 1 + (n-1) % 3;
    const anzahl = Math.min(3, Math.floor((n+1)/3));
    const name = wort("zahl");
    const start = n === 11;
    const offen = n >= 10;
    const weg = zeile === 3 ? "zurueck" : offen ? "aus" : "";
    const lang = wort("los").length > 5;
    const satz = [
      ["start", {name}], z ? ["prueft",{z}] : ["ende",{}], ["druck",{z}],
      ["abzug",{name,vor:z+1,z}], ["los",{los:wort("los")}]
    ][zeile];
    const pruefen = zeile !== 0 && zeile !== 3;
    const kopf = name.length > 10 ? 22 : 0;
    const anzeige = pruefen ? `${z} > 0` : n ? `${z+1} - 1` : "$zahl";
    const ausgaben = [3,2,1].slice(0,anzahl);
    if (start) ausgaben.push("$los");
    const bild = `
      ${kopf ? text(15,18,"$zahl","db-fett",false) : ""}
      <g transform="translate(0 ${kopf})">
      <path class="db-metall" d="M12 16h92l8 8v72H12z"/>
      ${kopf && !n ? "" : text(62,41,anzeige,"db-fett",true,n ? 18 : 14) +
        '<path class="db-leise" d="M22 51h80"/>'}
      ${text(62,kopf && !n ? 64 : 80,pruefen ? (z ? "True" : "False") : z,"db-hier db-fett",true,21)}

      <g transform="translate(-6 0)">
      <path class="db-leise" d="M126 96V56a42 42 0 0 1 84 0v40M120 96h98m-85-7V56a35 35 0 0 1 70 0v33"/>
      <path class="db-metall" d="M134 56a34 34 0 0 1 68 0v39h-68z"/>
      ${offen ? `<g transform="translate(${start ? 167 : 140} 0)">
        <g class="${start ? "db-start" : ""}">
          <path d="M14 74V58m0 2-6-4m6 11h18l6 7"/>
          <circle cx="7" cy="55" r="2"/>
          <path class="db-metall" d="M2 73h42l10 7v5H7z"/>
          <path d="M35 74h7l5 4H35zM10 78h12"/>
          ${[13,29,45].map(x => `<circle class="db-glas" cx="${x}" cy="89" r="6"/><circle cx="${x}" cy="89" r="1"/>`).join("")}
        </g>
      </g>` : ""}
      <path class="db-glas" d="M134 54a34 32 0 0 1 68 0v${offen ? 0 : 42}h-68z"/>
      <path class="db-leise" d="M144 33h48m-53 10h58"/>
      ${offen ? "" : '<path class="db-leise" d="M134 54h68m-68 11h68m-68 11h68m-68 11h68M157 92h22"/>'}
      </g>
      <g transform="translate(${lang ? "13 100" : "226 0"})">
        <rect class="db-konsole" y="9" width="${lang ? 262 : 50}" height="94" rx="6"/>
        <path class="db-prompt" d="M7 19l5 5-5 5"/>
        ${ausgaben.map((v,i) => text(lang ? 23 : i===3 ? 25 : 29,30+i*21,v,
          "db-ausgabe db-fett",!lang,i===3 ? 14 : 17)).join("")}
      </g></g>`;
    return { bild, satz, ...code(130 + kopf + (lang ? 100 : 0), zeilen, zeile, null, { weg }),
      alt: offen ? (start ? ["fahrt",{los:wort("los")}] : ["offen",{}]) :
        anzahl ? ["tor",{z,folge:ausgaben.join(", ")}] : ["leer",{name}] };
  }
};
