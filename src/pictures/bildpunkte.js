const zeilen = [
  "from station import pixel, fill", "for x in range(16):",
  '    pixel(x, 12, "$teal")', 'pixel(7, 4, "$gold")'
];
export default {
  id:"bildpunkte", ende:0, takt:0,
  namen:{teal:"teal",gold:"gold"},
  bild(_, {text,code}) {
    // Mittelpunkte der 16 × 16 LEDs, im Abstand von neun Einheiten.
    const x = i => 49+9*i;
    const y = j => 54+9*j;
    const raster = Array.from({length:16},(_,i)=>`M49 ${y(i)}h135.1`).join("");
    const linie = Array.from({length:16},(_,i)=>`M${x(i)-3} ${y(12)-3}h6v6h-6z`).join("");
    const bild = `<rect class="db-konsole" x="40" y="45" width="153" height="153" rx="6"/>
      <path class="db-raster" stroke-dasharray=".1 8.9" d="${raster}"/>
      <path class="db-prompt" stroke-dasharray="3 4" d="M112 48v35M43 90h62"/>
      <path class="db-pixelreihe" d="${linie}"/>
      <path class="db-pixel" d="M112 84l6 6-6 6-6-6z"/>
      <circle class="db-prompt" cx="49" cy="54" r="4"/>
      <path d="M49 25v20M78 20H184m-5-5 5 5-5 5M14 54v135m-5-5 5 5 5-5"/>
      ${text(49,19,"(0, 0)","db-fett")}
      ${text(202,27,"x","db-fett")}
      ${text(14,208,"y","db-fett")}
      ${[7,15].map(i=>text(x(i),40,i)).join("")}
      ${[0,4,12,15].map(i=>text(29,y(i)+5,i)).join("")}
      <path class="db-leise" d="M193 90h14m-14 72h14"/>
      ${text(241,95,"(7, 4)","db-hier db-fett")}
      ${text(241,167,"y = 12","db-fertig db-fett")}`;
    return { bild, ...code(231,zeilen), satz:["achsen",{}], alt:["feld",{}] };
  }
};
