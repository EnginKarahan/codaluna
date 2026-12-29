const zeilen = [
  "from station import drum, note",
  "for i in range(4):",
  '    drum("kick")',
  '    drum("snare")',
  'note("$ton", 2)'
];

export default {
  id: "for-schleife", ende: 7, takt: 2450, namen: { ton: "C5" },
  bild(n, { text, code, wort }) {
    const i = Math.max(0, Math.min(3, n - 2));
    const block = n >= 3 && n <= 5;
    const aktiv = [1, 2, 3, 1, 1, 1, 1, 4][n];
    const weg = n >= 6 ? "aus" : block || n === 2 ? "zurueck" : "";
    const satz = block ? ["paar",{i}] : ([
      ["start",{}],["kick",{}],["snare",{}],null,null,null,["ende",{}],["ton",{ton:wort("ton")}]
    ])[n];
    const spur = [0,1,2,3].map(j => {
      const zeit = j < i || n > 5 ? 3 : j > i ? 0 : block ? 2 : n;
      const hier = n < 6 && j === i;
      const schlag = (ab, d) => zeit < ab ? "" :
        `<path class="${hier && (block || zeit === ab) ? "db-hier db-signal" + (block && ab === 2 ? " db-zweiter" : "") : "db-fertig"}" pathLength="1" d="${d}"/>`;
      return `<g transform="translate(${60 + 51*j} 0)">
        ${text(0,25,j,hier ? "db-hier db-fett" : "",true,17)}
        <path class="db-leise" d="M-21 52h42m-42 28h42" stroke-dasharray="1 4"/>
        ${schlag(1,"M-21 52h3q5-27 10 0t9 0t7 0t6 0t4 0h3")}
        ${schlag(2,"M-21 80h4l3-10 3 19 3-24 3 27 3-18 3 11 3-14 3 16 3-10 3 3h8")}
        ${hier ? '<path class="db-hier" d="M-17 33h34M-23 41v57h46V41"/>' : ""}
      </g>`;
    }).join("");
    const bild = `
      ${text(16,25,"i","db-fett",false)}
      <path class="db-metall" d="M9 35h270v67H9z"/>
      <path class="db-leise" d="M34 35v67m205-67v67M9 66h25"/>
      <circle cx="21" cy="52" r="7"/><path d="M15 80h12m-12-5 12 10m-12 0 12-10"/>

      ${spur}
      <g class="${n === 7 ? "db-hier" : "db-leise"}">
        <path d="M251 71V53l16-4v18"/>
        <ellipse cx="247" cy="72" rx="4" ry="3"/><ellipse cx="263" cy="68" rx="4" ry="3"/>
        ${n === 7 ? text(259,92,"$ton","db-fett") : ""}
      </g>`;
    return { bild, satz, ...code(127, zeilen, aktiv, null, { weg, block }),
      alt: n === 1 ? ["einzeln",{}] : n === 7 ? ["schluss",{ton:wort("ton")}] :
        ["spur",{paare:Math.max(0, Math.min(4,n-1))}] };
  }
};
