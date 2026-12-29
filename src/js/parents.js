// Codaluna – Elternseite (eltern.html): Sprache setzen, Texte einfügen, Lumo zeigen.
import { initLocale, applyStatic, t } from "/src/js/i18n.js";
import { lumo } from "/src/js/companion.js";

initLocale();
applyStatic();
document.title = t("parents.title") + " · Codaluna";
document.getElementById("parents-lumo").innerHTML = lumo("happy", { size: 64 });
