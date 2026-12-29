export default {
  id: "platzhalter", ende: 0, takt: 0,
  namen: { tier:"tier", katze:"Katze", davor:"Eine ", danach:" lernt Python!" },
  bild(_, {text, code, laenge, wort}) {
    const links = 17 + laenge("$davor")*7.8;
    const rechts = links + laenge("{$tier}")*7.8;
    const ende = links + laenge("$katze")*7.8;
    const band = (y,inhalt) => `<g transform="translate(0 ${y})">
      <path class="db-glas" d="M8 0h272v42H8z"/>
      <path class="db-leise" stroke-dasharray="2 7" d="M14 5h260M14 37h260"/>
      ${text(17,26,inhalt,"db-fett",false,13)}
    </g>`;
    const bild = `${band(9,"$davor{$tier}$danach")}
      ${band(90,"$davor$katze$danach")}
      <path class="db-hier" d="M${links} 39h${rechts-links}M${links} 120h${ende-links}
        M${links} 53v34M${rechts} 53L${ende} 87"/>
      <path class="db-hier" d="M${(links+ende)/2} 58v22m-5-5 5 5 5-5"/>
      ${text(262-laenge('$tier = "$katze"')*8.4,75,'$tier = "$katze"',"db-hier db-fett",false)}`;
    const zeilen = ['$tier = "$katze"', 'print(f"$davor{$tier}$danach")'];
    return { bild, ...code(158,zeilen,-1,null,{umbruch:{1:['print(f"$davor{$tier}', '$danach")']}}),
      satz:["tausch",{name:wort("tier"),wert:wort("katze")}],
      alt:["band",{wert:wort("katze"),name:wort("tier")}] };
  }
};
