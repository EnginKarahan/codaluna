const zeilen = [
  '$held = {"$name": "Ada", "$level": 3}',
  'print($held["$name"])', 'print($held["$level"])'
];

export default {
  id: "woerterbuch", ende: 0, takt: 0,
  namen: { held:"held", name:"name", level:"level" },
  bild(_, {text, code, wort}) {
    const glaeser = ['"Ada"',3].map((v,i)=>`<g transform="translate(${78+132*i} 0)">
      <path class="db-glas" d="M-31 16v61a31 26 0 0 0 62 0V16z"/>
      <path class="db-metall" d="M-34 10h68v10h-68zM-22 10v5m8-5v5m8-5v5m8-5v5m8-5v5m8-5v5"/>
      <path class="db-fuellung" d="M-27 46q27 6 54 0v31a27 22 0 0 1-54 0z"/>
      <path class="db-leise" d="M-31 28h10m-10 6h6m-6 6h10"/>
      ${text(0,79,v,"db-fett",true,16)}
      <path class="db-metall" d="M-39 110v-9l7-7q32 29 64 0l7 7v9"/>
      ${text(0,132,i ? '["$level"]' : '["$name"]',"db-hier db-fett")}
    </g>`).join("");
    const bild = `<path class="db-metall" d="M13 57h262v12H13z"/>
      <path class="db-leise" d="M13 110h262M20 110v27m248-27v27"/>${glaeser}`;
    const umbruch = {0:['$held = {"$name": "Ada", ', '"$level": 3}']};
    return { bild, ...code(163,zeilen,-1,null,{umbruch}),
      satz:["zugriff",{name:wort("name")}], alt:["paar",{name:wort("name"),level:wort("level")}] };
  }
};
