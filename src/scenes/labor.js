const signs = [
  '<circle r="4.5"/>',
  '<path d="M0-5l5 9H-5z"/>',
  '<path d="M-4-4h8v8h-8z"/>'
];

function shelf(on) {
  const cases = signs.map((sign, i) => `
    <g transform="translate(${22+28*i} 47)">
      <g transform="rotate(${on ? 0 : [-12, 4, 17][i]})" class="${on ? "sz-align-"+i : ""}">
        <path class="db-glas" d="M-10 0v-36h20V0z"/>
        <path class="db-leise" d="M-7-8H7"/>
        ${on ? `<g class="db-fertig sz-step-2" transform="translate(0 -23)">${sign}</g>` : ""}
      </g>
    </g>`).join("");
  return `
    <path class="db-metall" d="M-2-2H109v108H-2z"/>
    <path class="db-leise" d="M99 0v105M0 47h99M0 54h99"/>
    ${cases}
    <g transform="translate(13 87)">
      <rect class="db-glas" width="72" height="13" rx="3"/>
      <path d="M29 6h14"/>
      ${on ? '<g class="sz-slide"><rect class="db-glas" y="-17" width="72" height="13" rx="3"/><path d="M29-11h14"/></g>' : ""}
    </g>`;
}

function vial(i, on) {
  const level = [29, 38, 24][i];
  const tilt = [-17, 7, 17][i];
  return `<g transform="translate(${141+48*i} 80)">
    <g class="${on ? "sz-sort-"+i : ""}" transform="rotate(${on ? 0 : tilt})">
      <path class="db-glas" d="M-15-57V0a15 15 0 0 0 30 0v-57z"/>
      <path class="db-metall" d="M-18-60h36v9h-36z"/>
      <path class="db-leise" d="M-10-60v5m7-5v5m6-5v5m7-5v5M-15-44h8m-8 7h5"/>
      ${on ? `<g class="sz-sample">
        <path class="sz-liquid" d="M-11-${level}q11 4 22 0V0a11 11 0 0 1-22 0z"/>
        <g transform="translate(0 -7)" class="sz-etched">${signs[i]}</g>
      </g>` : ""}
    </g>
    <path class="db-metall" d="M-20 23v-9l4-4q16 19 32 0l4 4v9z"/>
  </g>`;
}

function meter(x, angle, on) {
  return `<g transform="translate(${x} 77)">
    <path class="db-glas" d="M-26 12a29 29 0 1 1 52 0l-7 10h-38z"/>
    <path class="db-leise" d="M-23-4l4 1M-19-14l3 2M-11-21l2 4M0-24v5M11-21l-2 4M19-14l-3 2M23-4l-4 1"/>
    <g class="${on ? "db-fertig" : "db-leise"}">
      <g class="${on ? "sz-read" : ""}" transform="rotate(${on ? angle : -78})">
        <path d="M0 0V-17"/>
      </g>
      <circle r="2.5" class="sz-ink"/>
      ${on ? '<path class="sz-step-3" d="M-8 13h16M-4 8h8"/>' : ""}
    </g>
  </g>`;
}

export default {
  id: "labor", breite: 420, hoehe: 120,
  bild(an) {
    return `<g class="sz-scene sz-lab">
      <path class="db-nacht" d="M95-2h326v105H95z"/>
      <g class="db-stern">
        <path d="M166 11h5m-2.5-2.5v5M267 24h6m-3-3v6M368 11h4m-2-2v4"/>
        <g transform="translate(323 20) rotate(-17)">
          <circle r="12"/><path d="M-12-2C-40 1-15 7 11 4S30 0 12-2"/>
        </g>
      </g>
      <path class="db-eis" d="M95 77l62-24 47 7 38-17 43 14 67-21 17 4 21-14 31 16v61H95z"/>
      <path class="db-stern" d="M154 80l22-5m30 7 14 1M369 40l13-3 8-11-2 14"/>
      <path class="db-metall" d="M391-2l18 30v78h13V-2z"/>
      ${shelf(an)}
      <path class="db-metall" d="M-2 103h424v19H-2z"/>
      <path class="db-leise" d="M0 112h80M281 112h139"/>
      <path class="db-metall" d="M114 66h148v10H114z"/>
      ${[0,1,2].map(i => vial(i, an)).join("")}
      <path class="db-metall" d="M268 64l12-23h115l12 23v41H268z"/>
      ${meter(300, -8, an)}${meter(375, 47, an)}
      <path d="M334 76h7m-3.5-3.5v7"/>
    </g>`;
  }
};
