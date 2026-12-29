// 16 rows of 16 lamps, grouped by material instead of separate SVG nodes.
const grid = [
  ".......##.......",
  ".....######.....",
  "...####..####...",
  ".####......####.",
  ".##..........##.",
  ".##.++.......##.",
  ".##..++......##.",
  ".##...++.....##.",
  ".##..++......##.",
  ".##.++..++++.##.",
  ".##.....++++.##.",
  ".##..........##.",
  ".####......####.",
  "...####..####...",
  ".....######.....",
  ".......##......."
];

function screen(on) {
  const cells = { ".": "", "#": "", "+": "" };
  grid.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      cells[on ? row[x] : "."] += `M${20 + x*6} ${10 + y*6}h4v4h-4z`;
    }
  });
  return `
    <rect class="db-nacht" x="13" y="4" width="108" height="106" rx="6"/>
    <path class="sz-off" d="${cells["."]}"/>
    ${on ? `<g class="sz-pixels">
      <path class="sz-lit" d="${cells["#"]}"/>
      <path class="sz-cursor" d="${cells["+"]}"/>
    </g>` : ""}`;
}

const symbols = [
  "M0-3v12m-4 0h8M-5-7a7 7 0 0 0 0 10M5-7a7 7 0 0 1 0 10M-8-10a11 11 0 0 0 0 16M8-10a11 11 0 0 1 0 16",
  "M-11 8h22M-9 8V-1a9 9 0 0 1 18 0v9M-5 8V2H5v6M-5 5H5",
  "M-4-10h8m-6 0v7l-6 10q-1 2 2 2H6q3 0 2-2L2-3v-7M-5 3H5"
];

function panel(d, i, on) {
  return `<g transform="translate(165 ${23+i*34})">
    <rect class="db-glas" x="-17" y="-14" width="52" height="28" rx="4"/>
    <path d="${d}"/>
    ${i === 0 ? '<circle cy="-3" r="2"/>' : ""}
    <circle class="db-nacht" cx="24" r="6"/>
    ${on ? `<g class="sz-step-${i+1}">
      <circle class="sz-lit" cx="24" r="3.5"/>
      <path class="db-fertig" d="M-17 0h-10l-6 ${(1-i)*11}h-11"/>
    </g>` : ""}
  </g>`;
}

function station(on) {
  return `
    <path class="db-nacht" d="M194-2h228v112H194z"/>
    <g class="db-stern">
      <g transform="translate(367 25) rotate(-17)">
        <circle r="14"/><path d="M-14-3C-45 2-16 7 12 4S33 0 14-3M-9-7q4-4 10-3"/>
      </g>
      <path d="M226 24h6m-3-3v6M281 14h5m-2.5-2.5v5M330 31h5m-2.5-2.5v5"/>
    </g>
    <path class="db-eis" d="M199 64l33-20 25 15 32-13 39 15 42-11 15 6 21-14 16 7v61H199z"/>
    <path class="db-stern" d="M212 63l20-19-4 12 10-5m147 5 21-14-6 14M259 99l27 2m64-3 36-2"/>
    <g class="db-spiegel">
      <path d="M236 88v5m32-5v5m32-4v7m33-7v7m40-8v5M216 93h181"/>
      <path d="M247 73h123v11H247z"/>
      <path d="M226 88V68l6-6h34l6 6v20zM283 89V66a31 25 0 0 1 62 0v23z"/>
      <path d="M355 88V72a17 15 0 0 1 34 0v16z"/>
      <path d="M360 88V73q0-10 12-10t12 10v15M283 66h62m-31-25V29m-4 0h8"/>
      <path d="M242 62l7-15 7 15M231 42q24 16 34-12zM235 41l7-17 19 7M242 24l7 12"/>
      <circle cx="242" cy="24" r="2.5"/>
    </g>
    ${on ? `<g class="sz-network">
      <path class="sz-lit" d="M233 70h10v7h-10zM249 70h15v7h-15zM291 72h12v8h-12zM308 72h12v8h-12zM325 72h12v8h-12zM365 76h14v10h-14z"/>
      <path class="db-funk" d="M273 78h9m64 0h8M308 25q6-5 12 0m-16-5q10-9 20 0"/>
    </g>` : ""}`;
}

export default {
  id: "zentrale", breite: 420, hoehe: 120,
  bild(an) {
    return `<g class="sz-scene sz-core${an ? " sz-running" : ""}">
      ${station(an)}
      <path class="db-metall" d="M-2-2h230l-18 29v79h212v16H-2zM392-2l17 30v78h13V-2z"/>
      <path class="db-leise" d="M210 106h-10m23 8h95m19 0h83M221 0l-17 25"/>
      ${symbols.map((d,i) => panel(d,i,an)).join("")}
      ${screen(an)}
    </g>`;
  }
};
