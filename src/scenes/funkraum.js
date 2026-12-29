export default {
  id: "funkraum", breite: 420, hoehe: 120,
  bild(an) {
    const himmel = `
      <path class="db-nacht" d="M92 0h328v105H92z"/>
      <g class="db-stern">
        <path d="M139 33h5m-2.5-2.5v5M319 43h6m-3-3v6M215 17h4m-2-2v4"/>
        <path stroke-dasharray="0 1" d="M166 15h1M151 44h1M205 40h1M224 53h1M313 14h1M301 55h1M391 57h1M338 26h1M235 28h1"/>
        <g transform="translate(367 32) rotate(-17)">
          <circle r="16"/>
          <path d="M-16-3C-53 2-17 8 13 5S38 0 16-3M-10-8q5-4 12-4"/>
        </g>
      </g>
      <path class="db-eis" d="M106 78l49-21 26 10 18-4 42 17 58-10 42-16 24 11 22-4 33 7v38H106z"/>
      <path class="db-stern" d="M299 70l21 2 21-18-8 17 14-7 9 5m31-8-11 12 20-2M205 85l32 3m65-5 41-4m-23 13 41-3m8-10h16"/>
      <path class="db-stern" d="M235 96h57m-54-4h47M247 91l10-25h10l10 25m-24-14 17 9m-17 0 17-9"/>
      <g transform="translate(262 67)">
        <g class="${an ? "db-sendet" : "db-ruht"}">
          <path class="db-stern" d="M-30-22 0-36l30 14M0-36v27"/>
          <path class="db-spiegel" d="M-39-22Q0 21 39-22z"/>
          <path class="db-stern" d="M-25-20Q0 9 25-20M-11-20Q0 10 11-20"/>
          <circle class="db-nacht" r="5"/>
          <circle class="db-spiegel" cy="-36" r="3"/>
          ${an ? `<g class="db-funk">
            <path d="M-6-44q6-5 12 0"/>
            <path d="M-11-50q11-9 22 0"/>
            <path d="M-16-56q16-14 32 0"/>
          </g>` : ""}
        </g>
      </g>`;

    const pult = `
      <path class="db-metall" d="M-2-2H138l-20 31v77H-2zM391-2l18 30v78h13V-2z"/>
      <path class="db-leise" d="M129 0l-18 28v23M97 0v48M399 0l16 26v63M12 14h21m-21 6h21m-21 6h21"/>
      <path class="db-metall" d="M-2 102h424v20H-2z"/>
      <path class="db-leise" d="M0 112h78m233 0h109M334 102l-8 18M380 102l10 18"/>
      <path class="db-glas" d="M46 9h38v33H46z"/>
      <g class="${an ? "db-fertig" : "db-leise"}">
        <circle cx="65" cy="22" r="2"/><path d="M65 24v11m-5 0h10"/>
        ${an ? '<path d="M60 17a7 7 0 0 0 0 10m10-10a7 7 0 0 1 0 10M57 14a11 11 0 0 0 0 16m16-16a11 11 0 0 1 0 16"/>' : '<path d="M54 32l22-19"/>'}
      </g>

      <path class="db-metall" d="M13 105V56l7-7h128l8 7v49z"/>
      <rect class="db-nacht" x="23" y="58" width="87" height="38" rx="4"/>
      <path class="db-stern" d="M34 61v3m16-3v3m16-3v3m16-3v3m16-3v3M34 90v3m16-3v3m16-3v3m16-3v3m16-3v3"/>
      ${an ? '<path class="db-funk db-welle" pathLength="1" d="M28 77h8l4-7 4 14 4-7h7l4-12 5 24 5-18 4 6h6l4-5 3 10 4-5h15"/>' : '<path class="db-stern" d="M28 77h77"/>'}
      <circle class="db-glas" cx="133" cy="72" r="12"/>
      <path d="M133 72${an ? "l5-6" : "l-5 6"}M120 94h5m5 0h5m5 0h5"/>

      <path d="M156 104c12 0 4 11 18 11h41c13 0 13-11-2-11"/>
      <path class="db-glas" d="M177 106l4-7h31l5 7zM194 99V80h6v19z"/>
      <path class="db-metall" d="M181 59v6a16 16 0 0 0 32 0v-6h-5v6a11 11 0 0 1-22 0v-6z"/>
      <rect class="db-glas" x="186" y="35" width="22" height="40" rx="10"/>
      <path class="db-leise" d="M192 43h10m-11 5h12m-12 5h12m-12 5h12m-11 5h10"/>`;
    return `<g class="sz-scene sz-radio">${himmel}${pult}</g>`;
  }
};
