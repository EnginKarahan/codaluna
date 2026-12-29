const zeilen = [
  '$geheim = ""', 'for $zeichen in "$hallo":',
  "    $geheim = $geheim + chr(ord($zeichen) + 1)", "print($geheim)"
];

export default {
  id:"verschiebung", ende:0, takt:0,
  namen:{ geheim:"geheim", zeichen:"zeichen", hallo:"HALLO" },
  bild(_, {text, code, wort}) {
    const eingabe = wort("hallo");
    const a = eingabe.codePointAt(0);
    const b = String.fromCodePoint(a+1);
    const ausgabe = Array.from(eingabe,c=>String.fromCodePoint(c.codePointAt(0)+1)).join("");
    const band = j => `<g transform="translate(${j ? 24 : 9} ${j ? 96 : 12})">
      <path class="db-metall" d="M0 0h255v56H0z"/>
      ${[-2,-1,0,1,2].map((k,i)=>{
        const nummer = a+k+j;
        return `<g transform="translate(${i*51} 0)">
          <path class="${k ? "db-leise" : "db-hier db-glas"}" d="M0 0h51v56H0z"/>
          ${text(25.5,j?48:22,String.fromCodePoint(nummer),k?"":"db-hier db-fett",true,18)}
          ${text(25.5,j?20:46,nummer,k?"db-leise":"db-hier db-fett")}
        </g>`;
      }).join("")}
    </g>`;
    const bild = `${band(0)}${band(1)}
      <path class="db-hier" d="M137 68v7q0 7 7 7h1q7 0 7 7v6m-5-5 5 5 5-5"/>
      ${text(180,87,"+ 1","db-hier db-fett")}
      ${text(79,180,"$hallo","db-fett",true,17)}
      <path d="M129 174h29m-5-5 5 5-5 5"/>
      ${text(210,180,ausgabe,"db-fett",true,17)}`;
    const umbruch = {2:["    $geheim = $geheim + ", "chr(ord($zeichen) + 1)"]};
    return { bild, ...code(208,zeilen,-1,null,{umbruch}),
      satz:["eins",{a:eingabe[0],b}], alt:["spur",{a:eingabe[0],nr:a,neu:a+1,b,ausgabe}] };
  }
};
