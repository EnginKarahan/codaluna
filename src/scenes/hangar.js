function beacon(row, on) {
  const x = row % 2 ? 11 : -11;
  return `<g transform="translate(378 ${18 + row*20})">
    <circle class="db-nacht" cx="-11" r="7"/>
    <circle class="db-nacht" cx="11" r="7"/>
    ${on ? `<circle class="sz-lit sz-step-${row + 1}" cx="${x}" r="4.5"/>` : ""}
  </g>`;
}

function rover(on) {
  const wheels = [24, 58, 92].map(x => `
    <g transform="translate(${x} 0)">
      <circle class="db-glas" r="13"/>
      <circle class="db-metall" r="6"/>
      <path d="M-3 0h6"/>
    </g>`).join("");

  return `<g transform="translate(${on ? 90 : 52} 94)">
    <g class="${on ? "sz-drive" : ""}">
      <g transform="translate(30 -33)">
        <g class="${on ? "sz-mast" : ""}" transform="rotate(${on ? 0 : 72})">
          <path d="M0 0v-26l-12-7"/>
          <circle class="db-glas" cx="-13" cy="-34" r="4"/>
        </g>
      </g>
      <path class="db-glas" d="M30-32v-13h37l13 13z"/>
      <path class="db-metall" d="M2-33h91l19 15v10H10z"/>
      <path class="db-nacht" d="M72-26h18l10 8H72z"/>
      <path class="db-leise" d="M18-24h25m-25 7h15m23-15v18"/>
      ${wheels}
    </g>
  </g>`;
}

export default {
  id: "hangar", breite: 420, hoehe: 120,
  bild(an) {
    const view = `
      <path class="db-nacht" d="M130 6h208v90H130z"/>
      <g class="db-stern">
        <path d="M179 35h6m-3-3v6m40-15h4m-2-2v4M314 48h4m-2-2v4"/>
        <g transform="translate(274 36) rotate(-17)">
          <circle r="13"/>
          <path d="M-13-3C-42 2-14 7 11 4S30 0 13-3M-8-7q4-3 10-3"/>
        </g>
      </g>
      <path class="db-eis" d="M130 66l41-12 21 5 31-15 33 20 46-9 36 11v30H130z"/>
      <path class="db-stern" d="M192 59l15 3 16-18-6 17 10-6 9 10m45-6 21-4-10 11 16-4M181 76l33 4m15-9 29 2m15 9 33-5m-57 12h26"/>`;

    const gate = `
      <g transform="translate(0 ${an ? -100 : 0})">
        <g class="${an ? "sz-shutter" : ""}">
          <path class="db-glas" d="M128 5h212v91H128z"/>
          <path class="db-leise" d="M130 23h209M130 38h209M130 53h209M130 68h209M130 83h209"/>
          <path class="db-metall" d="M210 96v-7h48v7"/>
        </g>
      </g>
      <path class="db-metall" d="M-2-2H422v98h-85V64q0-54-69-54h-68q-69 0-69 54v32H-2z"/>
      <path class="db-leise" d="M121 96V64Q121 1 199 1h70q78 0 78 63v32M89 0v96"/>
      <path class="db-glas" d="M9 96V31l12-12h47l12 12v65z"/>
      <path class="db-leise" d="M44 19v77M22 36h11v18H22zM55 36h11v18H55z"/>
      <rect class="db-glas" x="353" y="6" width="50" height="84" rx="6"/>
      ${[0,1,2,3].map(row => beacon(row, an)).join("")}
      <path class="db-metall" d="M-2 96h424v26H-2z"/>
      <path class="db-leise" d="M0 107h36m171 0h46m78 0h89M196 96l-28 25M294 96l28 25"/>
      ${an ? '<path class="db-fertig sz-step-3" d="M263 102l8 5-8 5m12-10 8 5-8 5"/>' : ""}`;

    return `<g class="sz-scene sz-bay">${view}${gate}${rover(an)}</g>`;
  }
};
