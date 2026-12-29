const ruf = "$auf{$wort}$zu";
const zeilen = [
  "def $jubel($wort):", `    print(f"${ruf} ${ruf} ${ruf}")`,
  '$jubel("$hurra")', '$jubel("Python")'
];

export default {
  id:"bauplan", ende: 4, takt: 2400,
  namen: { jubel:"jubel", wort:"wort", hurra:"Hurra", auf:"", zu:"!" },
  bild(n, {text, code, wort}) {
    const aktiv = [0,2,1,3,1][n];
    const sprung = n===0 ? [0,2] : n%2 ? [aktiv,1] : null;
    const wert = n<=2 ? wort("hurra") : "Python";
    const name = wort("wort");
    const ausgabe = ["$hurra","Python"].slice(0,Math.floor(n/2)).map((v,i)=>{
      const ruf = `${wort("auf")}${v}$zu`;
      return text(31,103+i*23,[ruf,ruf,ruf].join(" "),"db-ausgabe",false,13);
    }).join("");
    const bild = `<path class="db-metall" d="M10 15h259l9 9v43H10z"/>
      <path class="db-leise" d="M111 15v52M122 28h12m-12 9h12m-12 9h12m-12 9h12"/>
      ${text(59,33,"$wort","db-fett")}
      ${text(59,56,n ? (n<=2 ? '"$hurra"' : '"Python"') : "–","db-hier db-fett")}
      ${[0,1,2].map(i=>`<g transform="translate(${161+i*45} 41)">
        <path class="db-glas" d="M-14-16h28v31h-28zM-8 9h16"/>
        ${n && !(n%2) ? text(0,5,"!","db-hier db-fett db-druck",true,18) : ""}
      </g>`).join("")}
      <rect class="db-konsole" x="10" y="77" width="268" height="61" rx="4"/>
      <path class="db-prompt" d="M18 93l5 5-5 5"/>${ausgabe}`;
    const umbruch = {1:[`    print(f"${ruf} `, `${ruf} `, `${ruf}")`]};
    return { bild, ...code(163,zeilen,aktiv,null,{sprung,umbruch}),
      satz: !n ? ["plan",{fn:wort("jubel")}] : n%2 ? ["ruf",{name,wert}] : ["druck",{wert}],
      alt: !n ? ["leer",{}] : ["anzeige",{wert,zahl:Math.floor(n/2)}] };
  }
};
