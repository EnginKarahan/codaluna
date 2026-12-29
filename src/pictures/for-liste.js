const zeilen = [
  '$songs = ["A", "B", "C"]', "for $song in $songs:", '    print("$laeuft", $song)'
];
export default {
  id: "for-liste", ende: 7, takt: 2000,
  namen: { songs:"songs", song:"song", laeuft:"Jetzt läuft:" },
  bild(n, {text, code, wort}) {
    const i = Math.min(2,Math.floor((n-1)/2));
    const aktiv = n===0 ? 0 : n%2 ? 1 : 2;
    const werte = ["A","B","C"];
    const name = wort("song");
    const wert = werte[i];
    const faecher = werte.map((titel,j) => `<g transform="translate(${35+54*j} 37)">
      <circle r="23" class="db-glas"/>
      <path class="db-leise" d="M-18 0a18 18 0 0 1 18-18M18 0A18 18 0 0 1 0 18"/>
      ${text(0,6,titel,"db-fett",true,17)}
      ${j===i && n<7 ? `<path class="db-hier" d="M-23 20v8h46v-8M0 28v8H${184-j*54}v-8"/>` : ""}
    </g>`).join("");
    const ausgabe = werte.slice(0,Math.floor(n/2));
    const bild = `${faecher}
      ${text(230,21,"$song","db-fett")}
      <rect class="db-metall" x="195" y="29" width="72" height="36" rx="4"/>
      ${text(231,53,n ? `"${wert}"` : "–","db-hier db-fett",true,18)}
      <rect class="db-konsole" x="10" y="85" width="268" height="75" rx="4"/>
      <path class="db-prompt" d="M19 102l5 5-5 5"/>
      ${ausgabe.map((v,k)=>text(34,112+19*k,`$laeuft ${v}`,"db-ausgabe",false)).join("")}`;
    const sprung = n===7 ? [1,3] : aktiv===2 ? [2,1] : null;
    const umbruch = {2:['    print("$laeuft", ', '$song)']};
    return { bild, ...code(185,zeilen,aktiv,null,{sprung,umbruch}),
      satz: !n ? ["start",{}] : n===7 ? ["ende",{name}] :
        aktiv===1 ? ["wert",{name,wert}] : ["druck",{wert}],
      alt: !n ? ["bereit",{}] : ["leser",{name,wert,zahl:ausgabe.length}] };
  }
};
