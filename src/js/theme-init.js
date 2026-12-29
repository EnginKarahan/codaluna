// Codaluna – Farbschema vor dem ersten Zeichnen setzen (kein Flackern) und Ladefehler beim Start melden.
// Klassisches Skript im <head>, kein Modul: Module laufen erst nach dem Aufbau der Seite.
(function () {
  var theme = "dark";
  try {
    theme = localStorage.getItem("pyquest.theme") || "dark";
  } catch (e) {}
  document.documentElement.dataset.theme = theme === "light" ? "light" : "dark";
})();

// Bricht beim Start der Download einer App-Datei ab, läuft kein einziges Modul, auch keine Übersetzung.
// Dann statt des ewigen Startbilds sagen, was los ist, und „Neu laden“ anbieten.
(function () {
  var TEXT = {
    de: ["Codaluna konnte nicht ganz geladen werden. Prüf deine Internetverbindung.", "Neu laden"],
    en: ["Codaluna couldn't load completely. Check your internet connection.", "Reload"],
    fr: ["Codaluna n'a pas pu se charger entièrement. Vérifie ta connexion internet.", "Recharger"],
    it: ["Codaluna non si è caricata del tutto. Controlla la connessione a internet.", "Ricarica"],
    tr: ["Codaluna tam olarak yüklenemedi. İnternet bağlantını kontrol et.", "Yeniden yükle"],
    es: ["Codaluna no se pudo cargar del todo. Revisa tu conexión a internet.", "Recargar"],
  };
  function show(e) {
    var box = document.querySelector("#boot:not(.hide) .box");
    if (!e.target || e.target.tagName !== "SCRIPT" || !box) return;
    var lang = "";
    try {
      lang = localStorage.getItem("pyquest.lang") || "";
    } catch (err) {}
    var text = TEXT[lang] || TEXT[(navigator.language || "de").slice(0, 2)] || TEXT.en;
    box.textContent = "";
    var p = document.createElement("p");
    p.setAttribute("role", "alert");
    p.textContent = text[0];
    var b = document.createElement("button");
    b.type = "button";
    b.className = "btn btn-primary";
    b.textContent = text[1];
    b.onclick = function () {
      location.reload();
    };
    box.append(p, b);
  }
  // Ladefehler steigen nicht auf, sind aber in der Capture-Phase zu sehen
  window.addEventListener("error", show, true);
})();
