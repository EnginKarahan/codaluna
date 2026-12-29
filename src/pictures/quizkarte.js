const zeilen = [
  "def $gross($zahl):", "    if $zahl > 100:", "        return 1",
  "    else:", "        return 0", "print($gross(250))", "print($gross(7))"
];
export default {
  id:"quizkarte", ende:0, takt:0,
  namen:{ gross:"ist_gross", zahl:"zahl", frage:"frage", antwort:"antwort" },
  bild(_, {text, code, wort}) {
    const bild = `<path class="db-leise" d="M15 13H7v121h8m258-121h8v121h-8"/>
      <path class="db-metall" d="M17 56h48l12 12v44H17zM211 56h48l12 12v44h-60z"/>
      ${text(47,91,"?","db-fett",true,22)}
      ${text(241,91,"?","db-fett",true,22)}
      ${[0,1,2].map(j=>text(47+j*97,132,`[${j}]`,j===1 ? "db-hier db-fett" : "")).join("")}
      <path class="db-hier db-glas" d="M55 12h160l14 14v73H55zM215 12v14h14"/>
      <path class="db-leise" d="M66 62h152"/>
      <path class="db-hier" d="M134 112h20M144 99v13"/>
      ${text(68,31,'"$frage":',"db-hier db-fett",false)}
      ${text(144,53,'"$gross(250)"',"db-fett")}
      ${text(68,85,'"$antwort":',"db-hier db-fett",false)}
      ${text(206,85,1,"db-fett",true,18)}`;
    return { bild, ...code(162,zeilen),
      satz:["beispiel",{frage:wort("frage"),antwort:wort("antwort")}],
      alt:["karte",{fn:wort("gross")}] };
  }
};
