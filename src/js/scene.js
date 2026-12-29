// Codaluna – Szenen der Hauptbereiche: im Ruhemodus und wieder in Betrieb.
// Gezeichnet in src/scenes/<id>.js als { id, breite, hoehe, bild(an) }, Farben und Übergang in
// src/css/pictures.css. Zu sehen am Kapitelanfang und im Dialog „Bereich wieder online“.

import { t } from "/src/js/i18n.js";
import { escapeHtml } from "/src/js/errors.js";
import SCENES from "/src/scenes/index.js";

// on: in Betrieb · wake: einmalig den Übergang zeigen
export function sceneHtml(id, on, name, { wake = false } = {}) {
  const s = SCENES[id];
  return `<div class="scene${wake ? " scene-wake" : ""}"><svg class="pic-svg" viewBox="0 0 ${s.breite} ${s.hoehe}" role="img"
    aria-label="${escapeHtml(t(on ? "scene.on" : "scene.off", { name }))}" fill="none" stroke="currentColor"
    stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${s.bild(on)}</svg></div>`;
}
