export default {
  id: "vergleich", ende: 0, takt: 0, namen: {},
  bild(_, {text, code}) {
    const bild = ["10 > 3","5 == 6"].map((test,i) => `
      <g transform="translate(0 ${35+i*55})">
        <path class="db-metall" d="M12-21h82l10 10v32H12z"/>
        ${text(57,6,test,"db-fett",true,17)}
        <path class="db-leise" d="M104 0h18m36 0h28"/>
        <circle cx="125" r="3"/><circle cx="155" r="3"/>
        <path class="db-hier" d="M128 0${i ? "l22-14" : "h24"}"/>
        <rect class="db-konsole" x="186" y="-21" width="90" height="42" rx="6"/>
        ${text(231,6,i ? "False" : "True","db-ausgabe db-fett",true,18)}
      </g>`).join("");
    return { bild, ...code(138,["print(10 > 3)","print(5 == 6)"]),
      satz:["test",{}], alt:["kontakt",{}] };
  }
};
