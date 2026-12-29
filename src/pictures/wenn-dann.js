const zeilen = [
  "$punkte = 70", "if $punkte >= 100:", '    print("$level")',
  "elif $punkte >= 50:", '    print("$fast")', "else:", '    print("$weiter")'
];

export default {
  id: "wenn-dann", ende: 4, takt: 2300,
  namen: { punkte: "punkte", level: "Level geschafft!", fast: "Fast!", weiter: "Weiter üben!" },
  bild(n, {text, code, wort}) {
    const aktiv = [0,1,3,4,4][n];
    const sprung = n === 1 ? [1,3] : n === 4 ? [4,7] : null;
    const schalter = [0,1,2].map(j => {
      const an = j === 0 && n === 1 || j === 1 && n >= 2;
      const dran = j < n && j < 2;
      return `<g transform="translate(0 ${25+32*j})" class="${an ? "db-hier" : "db-leise"}">
        ${text(18,5,["70 >= 100","70 >= 50","else"][j], an ? "db-fett" : "",false)}
        <path d="M111 0h19m37 0h18"/>
        <circle cx="133" r="3"/><circle cx="164" r="3"/>
        <path d="M136 0${j === 1 && dran ? "h25" : "l23-12"}"/>
        ${dran ? text(230,6,j ? "True" : "False","db-fett",true,16)
          : '<path d="M222 0h16" stroke-dasharray="3 4"/>'}
      </g>`;
    }).join("");
    const bild = `<path class="db-metall" d="M8 7h264l8 8v90H8z"/>
      ${schalter}
      <rect x="8" y="112" width="272" height="32" rx="4" class="db-konsole"/>
      <path class="db-prompt" d="M18 123l5 5-5 5m10 0h7"/>
      ${n >= 3 ? text(44,134,"$fast","db-ausgabe db-fett",false,16) : ""}`;
    const fast = wort("fast");
    return { bild, ...code(169,zeilen,aktiv,null,{sprung, umbruch:{2:['    print(', '"$level")'], 6:['    print(', '"$weiter")']}}),
      satz: [["start",{name:wort("punkte")}],["nein",{}],["ja",{}],["druck",{}],["vorbei",{}]][n],
      alt: n >= 3 ? ["ausgabe",{fast}] : [["offen",{}],["oben",{}],["mitte",{}]][n] };
  }
};
