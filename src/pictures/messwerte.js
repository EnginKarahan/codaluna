const werte = [21,25,19,28,23,24];
const zeilen = [
  "$temps = [21, 25, 19, 28, 23, 24]", 'print("$niedrig", min($temps))'
];
export default {
  id:"messwerte", ende:0, takt:0,
  namen:{temps:"temps", niedrig:"Niedrigste Temperatur:"},
  bild(_, {text,code}) {
    const striche = werte.map((v,i)=>{
      const x = 34+44*i;
      const y = 131 - (v-18)*9;
      const extrem = v===19 || v===28;
      return `<g transform="translate(${x} 0)">
        <path class="db-leise" d="M0 139V${y}"/>
        ${extrem ? `<path class="db-hier db-voll" d="M-5 ${y-4}h10v8h-10z"/>` :
          `<circle class="db-glas" cy="${y}" r="4"/>`}
        ${text(0,y-11,v,extrem?"db-hier db-fett":"db-fett",true,16)}
        ${extrem ? text(0,161,v===19?"min":"max","db-hier db-fett") : ""}
      </g>`;
    }).join("");
    const bild = `<path class="db-metall" d="M13 10h252l10 10v119H13z"/>
      <path class="db-leise" d="M14 41h6m-6 27h6m-6 27h6m-6 27h6m254-81h-6m6 27h-6m6 27h-6m6 27h-6"/>
      ${striche}`;
    const umbruch = {
      0:["$temps = [", "21, 25, 19, 28, 23, 24]"],
      1:["print(", '"$niedrig", ', "min($temps))"]
    };
    return { bild, ...code(190,zeilen,-1,null,{umbruch}),
      satz:["werte",{}], alt:["reihe",{folge:werte.join(", ")}] };
  }
};
