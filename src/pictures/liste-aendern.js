const zeilen = [
  '$team = ["Yara", "Noah"]', '$team.append("Lena")', "$team.sort()", "print($team)"
];

export default {
  id: "liste-aendern", ende: 3, takt: 2400, namen: { team:"team" },
  bild(n, {text, code, wort}) {
    const team = ["Yara","Noah","Lena"];
    const reihe = n < 2 ? team.slice(0,2+n) : [...team].sort();
    const faecher = [0,1,2].map(i => {
      const name = reihe[i];
      const muster = team.indexOf(name);
      const bewegt = n === 1 && i === 2 ? "db-ein" : n === 2 ? ["db-links","","db-rechts"][i] : "";
      return `<g transform="translate(${58+i*86} 0)">
        <path class="db-leise" d="M-39 73v9h78v-9M-34 74h68" />
        ${name ? text(0,102,`[${i}]`,"db-fett") : ""}
        ${name ? `<g class="${bewegt}">
          <path class="db-glas" d="M-33 12h54l12 12v49h-66zM21 12v12h12"/>
          <path class="db-leise" d="M-23 23h${10+muster*9}M-23 61h46"/>
          ${text(0,49,`"${name}"`,n===1 && i===2 ? "db-hier db-fett" : "db-fett",true,15)}
          ${n===1 && i===2 ? '<path class="db-hier" d="M-28 55h56"/>' : ""}
        </g>` : '<path class="db-leise" stroke-dasharray="4 5" d="M-33 68V12h66v56"/>'}
      </g>`;
    }).join("");
    const bild = `<path class="db-metall" d="M9 29h270v39H9z"/>${faecher}
      <rect x="10" y="115" width="268" height="32" rx="4" class="db-konsole"/>
      <path class="db-prompt" d="M19 126l5 5-5 5"/>
      ${n===3 ? text(33,136,"['Lena', 'Noah', 'Yara']","db-ausgabe",false) : ""}`;
    return { bild, ...code(172, zeilen,n),
      satz:[["team",{name:wort("team")}],["neu",{}],["sortiert",{}],["druck",{}]][n],
      alt: [n===0 ? "zwei" : "reihe", {folge:reihe.join(", ")}] };
  }
};
