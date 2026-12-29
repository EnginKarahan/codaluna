// Codaluna – Farbschema vor dem ersten Zeichnen setzen (kein Flackern).
// Klassisches Skript im <head>, kein Modul: Module laufen erst nach dem Aufbau der Seite.
(function () {
  var theme = "dark";
  try {
    theme = localStorage.getItem("pyquest.theme") || "dark";
  } catch (e) {}
  document.documentElement.dataset.theme = theme === "light" ? "light" : "dark";
})();
