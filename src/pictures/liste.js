export default {
  id: "liste", ende: 0, takt: 0, eigenerCode: true, namen: { proben: "proben" },
  bild(_, { text, wort, laenge, ersetzen }) {
    const proben = [21, 25, 19];
    const glaeser = proben.map((wert, i) => {
      const y = 110 - wert * 2;
      return `<g transform="translate(${59 + 85*i} 0)">
        <path class="db-glas" d="M-19 34v62a19 19 0 0 0 38 0V34z"/>
        <path class="db-metall" d="M-23 27h46v10h-46zM-15 27v5m6-5v5m6-5v5m6-5v5m6-5v5m6-5v5"/>
        <path class="db-fuellung" d="M-15 ${y}q15 4 30 0V96a15 15 0 0 1-30 0z"/>
        <path class="db-leise" d="M-18 44h7m-7 6h4m-4 6h7m-7 6h4"/>
        ${text(0,94,wert,"db-fett",true,19)}
        <path class="db-metall" d="M-29 121v-8l6-6q23 24 46 0l6 6v8"/>
        ${text(0,143,`[${i}]`,i === 0 ? "db-hier db-fett" : "")}
      </g>`;
    }).join("");
    const name = wort("proben");
    const zugriff = "print($proben[0])";
    const px = laenge(zugriff) > 24 ? 13 : 14;
    const ende = 144 + (laenge(zugriff) - 6) * px * .3;
    return { hoehe: 191,
      quelle: ersetzen("$proben = [21, 25, 19]\n" + zugriff),
      listing: "", satz: ["position", {}], alt: ["alt", { name }],
      bild: `${text(144,17,"$proben = [21, 25, 19]")}
        <path class="db-metall" d="M13 68h262v12H13z"/>
        <path class="db-leise" d="M13 121h262M20 121v25m248-25v25"/>
        ${glaeser}
        <path class="db-hier" d="M37 134v15h44v-15M59 149v7"/>
        <g class="db-hier">
          ${text(ende - laenge(zugriff)*px*.6,177,zugriff,"db-fett",false,px)}
          <path d="M${ende+6} 171h17m-5-5 5 5-5 5"/>
          ${text(ende+29,177,21,"db-fett",false,px)}
        </g>` };
  }
};
