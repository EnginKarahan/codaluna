#!/usr/bin/env python3
"""Codaluna – Browser-Test (Ende zu Ende) mit Playwright.

Startet serve.py auf einem freien Port und bedient die App wie eine Lernende:
Ausführen, Fehler, Erfolg, Weiter, input(), Stopp, Endlosschleife, Editor-Tasten,
Fortschritt nach Neuladen, Sprachwechsel, Mobilansicht, geteilte Links, Offline-Start.
Zuerst läuft der Abschnitt mit den Zeitmessungen allein, danach die übrigen gleichzeitig.

    pip install playwright && python3 -m playwright install chromium
    python3 tests/e2e_browser.py              # Ergebnis in der Konsole
    python3 tests/e2e_browser.py --shots DIR  # zusätzlich Screenshots
    python3 tests/e2e_browser.py --browser webkit  # oder firefox (Offline-Start nur in Chromium)

Eigenes Chromium:  CODALUNA_CHROMIUM=/pfad/zu/chrome python3 tests/e2e_browser.py
"""
import argparse
import asyncio
import json
import os
import socket
import subprocess
import sys
import time

from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
results = []


def check(name, ok, detail=""):
    results.append((name, bool(ok), detail))
    print(("✓ " if ok else "✗ ") + name + (f"  ({detail})" if detail and not ok else ""))


def free_port():
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


async def new_context(browser, **options):
    """Immer deutsch starten, egal welche Sprache der Rechner hat."""
    return await browser.new_context(locale="de-DE", **options)


async def set_code(page, code):
    await page.evaluate("(c) => document.querySelector('.CodeMirror').CodeMirror.setValue(c)", code)


async def get_code(page):
    return await page.evaluate("document.querySelector('.CodeMirror').CodeMirror.getValue()")


async def console_text(page):
    return await page.evaluate("document.querySelector('#console-out').innerText")


async def wait_idle(page, timeout=30):
    """Wartet, bis der Ausführen-Knopf wieder aktiv ist (Python bereit, nichts läuft)
    und die Konsole ihre gesammelte Ausgabe gezeichnet hat (sie rendert pro Frame)."""
    t0 = time.time()
    while time.time() - t0 < timeout:
        if not await page.evaluate("document.querySelector('#run-btn').disabled"):
            await page.evaluate("new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))")
            await asyncio.sleep(0.05)
            return time.time() - t0
        await asyncio.sleep(0.05)
    return None


async def run(page, code=None, timeout=30):
    if code is not None:
        await set_code(page, code)
    await page.click("#run-btn")
    await asyncio.sleep(0.15)
    return await wait_idle(page, timeout)


async def desktop(browser, base, shots):
    ctx = await new_context(browser, viewport={"width": 1440, "height": 900})
    page = await ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    stats = []  # Tests (auch gegen die Live-Seite) dürfen Statistik und Fehlerberichte nicht füllen
    page.on("request", lambda r: stats.append(r.url) if "stats." in r.url else None)

    t0 = time.time()
    await page.goto(base + "/")
    await page.wait_for_selector("#boot.hide", state="attached", timeout=20000)
    check("Startbildschirm verschwindet schnell", time.time() - t0 < 5, f"{time.time() - t0:.1f}s")
    welcome = await page.query_selector(".welcome-modal")
    check("Willkommensdialog beim ersten Start", welcome is not None)
    if welcome:
        await page.click("[data-skip]")
    ready = await wait_idle(page, 60)
    check("Python wird geladen", ready is not None)
    week = await page.inner_text('.stat[data-kind="week"] .val')
    check("Kopfzeile zeigt das Wochenziel statt einer Streak", week.strip() == "0/3", week)
    check("Lumo sitzt im Konsolenkopf", await page.query_selector("#buddy .lumo") is not None)
    check("Lumo erzählt den Missions-Aufhänger", await page.query_selector("#lesson-pane .story .lumo") is not None)
    check("Erste Mission zeigt den Bereich der Station", await page.query_selector("#lesson-pane .region-banner") is not None)
    await page.click('.lesson-item[data-act="map"]')
    await page.wait_for_selector(".map-modal .map-svg", timeout=3000)
    check("Stationskarte zeigt alle Bereiche", await page.evaluate("document.querySelectorAll('.map-modal .map-node').length") >= 4)
    await page.keyboard.press("Escape")

    # Lektion 1: Start-Code unverändert -> Hinweis statt Erfolg
    await run(page)
    check("Unveränderter Start-Code besteht nicht", await page.query_selector(".result-card.hint") is not None)
    # Lösung ohne vorherigen Versuch? (Versuch ist erfolgt -> Lösung darf geladen werden)
    await run(page, 'print("Ich lerne Python!")\n')
    ok_card = await page.query_selector(".result-card.ok")
    check("Eigene Nachricht besteht Lektion 1", ok_card is not None, await console_text(page))
    check("Lumo spricht die Erfolgskarte", await page.query_selector(".result-card.ok .lumo-happy") is not None)
    week = await page.inner_text('.stat[data-kind="week"] .val')
    check("Ein Lauf zählt als Übungstag", week.strip() == "1/3", week)
    if shots:
        await page.screenshot(path=os.path.join(shots, "desktop-success.png"))
    check("Sidebar markiert Lektion 1 als erledigt", await page.query_selector('.lesson-item.done[data-id="s1-l1"]') is not None)
    # Bonus-Aufgabe (ohne versteckte Tests) im selben Zug lösen
    await page.click("#expert-toggle")
    await run(page, 'print("Hallo", "Welt!", "\\nZweite Zeile")\n')
    check("Bonus-Aufgabe wird erkannt", await page.query_selector(".result-card.bonus") is not None, await console_text(page))
    check("Bonus erscheint in der Lektion als gelöst", await page.query_selector(".expert.solved") is not None)
    await page.click(".result-card.ok .btn-primary")
    await asyncio.sleep(0.2)
    title = await page.inner_text("#lesson-pane h1")
    check("Weiter-Knopf öffnet Lektion 2", "Variablen" in title, title)

    # „▶ Ausprobieren“ führt das Beispiel aus, ohne den Editor anzufassen
    await set_code(page, "# mein Code\n")
    await page.click(".lesson-body .try-btn")
    await asyncio.sleep(0.15)
    await wait_idle(page)
    txt = await console_text(page)
    check("Ausprobieren führt das Beispiel in der Konsole aus", "7" in txt and await get_code(page) == "# mein Code\n", txt[:120])
    check("Ausprobieren prüft nicht", await page.query_selector(".result-card.ok, .result-card.hint") is None)

    # Ton-Schalter
    await page.click("#sound-btn")
    check("Ton lässt sich ausschalten", await page.get_attribute("#sound-btn", "aria-pressed") == "false")
    await page.click("#sound-btn")
    check("Ton lässt sich einschalten", await page.get_attribute("#sound-btn", "aria-pressed") == "true")

    # Fehlerkarte + markierte Zeile
    await run(page, 'lieblingszahl = 7\nprnt(lieblingszahl)\n')
    check("Fehlerkarte erscheint", await page.query_selector(".err-card") is not None)
    txt = await console_text(page)
    check("Fehler erklärt Tippfehler (Meintest du print?)", "print" in txt and "Meintest" in txt, txt[:200])
    check("Fehlerzeile im Editor markiert", await page.query_selector(".cm-error-line") is not None)
    if shots:
        await page.screenshot(path=os.path.join(shots, "desktop-error.png"))
    await run(page, "lieblingszahl = 7\nprint(lieblingszahl)\n")
    check("Behobener Fehler besteht Lektion 2", await page.query_selector(".result-card.ok") is not None)

    # Korrekturvorschlag: Stelle markieren, Vorschlag zeigen, mit einem Klick übernehmen
    await page.click('.lesson-item[data-id="sandbox"]')
    await run(page, 'print("hallo", "wie geht es Dir?" \\n "sagt der fremde Mann.")\n')
    mark = await page.text_content(".err-card .err-line mark") if await page.query_selector(".err-card .err-line mark") else ""
    check("Fehlerkarte markiert die Stelle (\\n)", mark == "\\n", mark)
    check("Stelle ist auch im Editor markiert", await page.query_selector(".cm-error-spot") is not None)
    check("Fehlerkarte zeigt einen Vorschlag", await page.query_selector(".err-card .err-line.fix ins") is not None)
    await page.click(".err-card [data-apply]")
    code = await get_code(page)
    check("Übernehmen korrigiert die Zeile", code == 'print("hallo", "wie geht es Dir?\\nsagt der fremde Mann.")\n', code)
    await run(page, code)
    txt = await console_text(page)
    check("Korrigierter Code läuft", await page.query_selector(".err-card") is None and "sagt der fremde Mann." in txt, txt[:120])

    # print ohne Zeilenumbruch und frischer Namensraum
    await page.click('.lesson-item[data-id="sandbox"]')
    await run(page, 'print("abc", end="")\n')
    check("Ausgabe ohne Zeilenumbruch erscheint sofort", (await console_text(page)).startswith("abc"))
    await run(page, "x = 5\n")
    await run(page, "print(x)\n")
    check("Variablen bleiben nicht zwischen Läufen hängen", await page.query_selector(".err-card") is not None)

    # input() und Stop während input()
    await set_code(page, 'name = input("Name? ")\nprint("Hallo " + name)\n')
    await page.click("#run-btn")
    await page.wait_for_selector("#console-input.show", timeout=10000)
    await page.fill("#console-input-field", "Ada")
    await page.press("#console-input-field", "Enter")
    await wait_idle(page)
    check("input() funktioniert", "Hallo Ada" in await console_text(page))
    await set_code(page, 'x = input("Warte: ")\n')
    await page.click("#run-btn")
    await page.wait_for_selector("#console-input.show", timeout=10000)
    t0 = time.time()
    await page.click("#stop-btn")
    d = await wait_idle(page, 10)
    check("Stop während input() wirkt sofort", d is not None and time.time() - t0 < 2, f"{time.time() - t0:.2f}s")

    # Endlosschleife mit Ausgabe: wird gestoppt, Oberfläche bleibt bedienbar
    t0 = time.time()
    d = await run(page, 'while True:\n    print("x")\n', timeout=30)
    check("Endlosschleife mit print wird gestoppt", d is not None and time.time() - t0 < 10, f"{time.time() - t0:.1f}s")
    check("Hinweis auf zu viel Ausgabe", await page.query_selector(".result-card.warn") is not None)
    t0 = time.time()
    await page.evaluate("1 + 1")
    check("Oberfläche reagiert nach Ausgabe-Flut", time.time() - t0 < 1)

    # Endlosschleife ohne Ausgabe: Stop
    await set_code(page, "while True:\n    pass\n")
    await page.click("#run-btn")
    await asyncio.sleep(1)
    t0 = time.time()
    await page.click("#stop-btn")
    d = await wait_idle(page, 10)
    check("Stop beendet Rechen-Schleife", d is not None and time.time() - t0 < 3, f"{time.time() - t0:.2f}s")
    check("Nach Stop läuft das nächste Programm", (await run(page, 'print("weiter")\n')) is not None and "weiter" in await console_text(page))

    # Editor: Tab mit Markierung rückt ein statt zu löschen
    await set_code(page, "print(1)\nprint(2)\n")
    await page.evaluate(
        "() => { const cm = document.querySelector('.CodeMirror').CodeMirror; cm.focus(); cm.setSelection({line:0,ch:0},{line:1,ch:8}); }"
    )
    await page.keyboard.press("Tab")
    code = await get_code(page)
    check("Tab rückt markierte Zeilen ein", code.startswith("    print(1)\n    print(2)"), repr(code))
    await page.keyboard.press("Shift+Tab")
    check("Shift+Tab rückt wieder aus", (await get_code(page)).startswith("print(1)\nprint(2)"))

    # Fortschritt bleibt nach Neuladen, Fortsetzen bei der letzten Lektion
    await page.click('.lesson-item[data-id="s1-l3"]')
    await set_code(page, "# mein Entwurf\n")
    await asyncio.sleep(0.6)  # Autosave
    await page.reload()
    await page.wait_for_selector("#boot.hide", state="attached", timeout=20000)
    title = await page.inner_text("#lesson-pane h1")
    check("Nach Neuladen geht es bei der letzten Lektion weiter", "Spar" in title, title)
    check("Code wurde automatisch gespeichert", "mein Entwurf" in await get_code(page))
    check("Erledigte Lektionen bleiben erledigt", await page.query_selector('.lesson-item.done[data-id="s1-l2"]') is not None)

    # Fortschritt-Dialog
    await page.click("#stats-btn")
    await page.wait_for_selector(".progress-modal", timeout=3000)
    earned = await page.evaluate("document.querySelectorAll('.badge.earned').length")
    check("Fortschritt-Dialog zeigt verdiente Abzeichen", earned >= 3, str(earned))
    await page.click('.goal-opt[data-goal="2"]')
    week = await page.inner_text('.stat[data-kind="week"] .val')
    check("Wochenziel lässt sich ändern", week.strip() == "1/2", week)
    secrets = await page.evaluate("document.querySelectorAll('.badge.secret').length")
    check("Geheime Entdeckungen werden als Rätsel gezeigt", secrets >= 7, str(secrets))
    await page.keyboard.press("Escape")

    # Sprachwechsel
    await page.click("#lang-btn")
    await page.click('.lang-opt[data-lang="tr"]')
    await asyncio.sleep(0.2)
    label = await page.inner_text("#run-label")
    check("Sprachwechsel übersetzt die Oberfläche", label.strip() != "Ausführen", label)
    check("HTML-lang folgt der Sprache", await page.evaluate("document.documentElement.lang") == "tr")
    await page.click("#lang-btn")
    await page.click('.lang-opt[data-lang="de"]')

    # Hell/Dunkel
    await page.click("#theme-btn")
    check("Theme-Umschalter", await page.evaluate("document.documentElement.dataset.theme") == "light")
    if shots:
        await page.screenshot(path=os.path.join(shots, "desktop-light.png"))
    await page.click("#theme-btn")

    check("Keine JavaScript-Fehler", not errors, "; ".join(errors[:3]))
    check("Automatisierte Browser senden nichts an die Statistik", not stats, "; ".join(stats[:3]))
    await ctx.close()


async def mobile(browser, base, shots):
    phone = {} if browser.browser_type.name == "firefox" else {"is_mobile": True}  # Firefox kennt das nicht
    ctx = await new_context(browser, viewport={"width": 360, "height": 740}, has_touch=True, **phone)
    page = await ctx.new_page()
    await page.goto(base + "/")
    await page.wait_for_selector("#boot.hide", state="attached", timeout=20000)
    if await page.query_selector("[data-skip]"):
        await page.click("[data-skip]")
    await wait_idle(page, 60)
    overflow = await page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
    check("Mobil: kein horizontaler Überlauf", overflow <= 0, str(overflow))
    install_visible = await page.evaluate("getComputedStyle(document.querySelector('#install-btn')).display")
    check("Installieren-Knopf versteckt, solange nicht möglich", install_visible == "none", install_visible)
    await page.click('.mtab[data-tab="code"]')
    await set_code(page, 'print("Hallo vom Handy")\n')
    await page.click("#run-btn")
    await asyncio.sleep(0.2)
    await wait_idle(page)
    check("Mobil: Erfolgskarte in der Konsole", await page.query_selector(".result-card.ok") is not None)
    if shots:
        await page.screenshot(path=os.path.join(shots, "mobile-success.png"))
    await page.click(".result-card.ok .btn-primary")
    await asyncio.sleep(0.2)
    on_task = await page.evaluate("!document.querySelector('#workspace').classList.contains('show-code')")
    check("Mobil: Weiter zeigt die neue Aufgabe", on_task)
    await page.click("#menu-btn")
    await asyncio.sleep(0.3)
    check("Mobil: Lernpfad öffnet als Drawer", await page.evaluate("document.querySelector('#sidebar').classList.contains('open')"))
    if shots:
        await page.screenshot(path=os.path.join(shots, "mobile-drawer.png"))
    await ctx.close()


async def missions(browser, base, shots):
    """Außeneinsätze: Lumo fliegt animiert, das Ergebnis kommt erst danach; Crash; Sperren."""
    ctx = await new_context(browser, viewport={"width": 1440, "height": 900})
    page = await ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    await page.add_init_script("localStorage.setItem('pyquest.onboarded.v1','1')")
    await page.goto(base + "/")
    await page.wait_for_selector("#boot.hide", state="attached", timeout=20000)
    await wait_idle(page, 60)
    await page.evaluate("document.querySelector('.lesson-item[data-id=\"g-1\"]').click()")  # gesperrt (aria-disabled)
    await asyncio.sleep(0.2)
    toast = await page.evaluate("document.querySelector('#toasts').innerText")
    check("Gesperrte Nebenmission sagt, was vorher fehlt", "Frag den Computer" in toast, toast)
    await page.click('.lesson-item[data-id="d-1"]')
    await set_code(page, "from drone import *\n" + "move()\n" * 5)
    await page.click("#run-btn")
    await page.wait_for_selector(".stage-world:not([hidden])", timeout=15000)
    early = await page.query_selector(".result-card.ok")
    check("Eisfeld erscheint, Ergebnis wartet auf Lumos Flug", early is None)
    await page.wait_for_selector(".result-card.ok", timeout=15000)
    check("Einsatz 1 besteht nach dem Flug", True)
    if shots:
        await page.screenshot(path=os.path.join(shots, "drone-done.png"))
    # Vorspulen: langer Flug ist per Klick sofort fertig
    await page.click(".result-card.ok .btn-primary")
    await set_code(page, "from drone import *\nfor i in range(4):\n    move()\nturn_left()\nmove()\nmove()\n")
    await page.click("#run-btn")
    await page.wait_for_selector(".stage-world:not([hidden])", timeout=15000)
    t0 = time.time()
    await page.click(".stage-world")
    await page.wait_for_selector(".result-card.ok", timeout=15000)
    check("Vorspulen zeigt das Ergebnis sofort", time.time() - t0 < 1.5, f"{time.time() - t0:.2f}s")
    await set_code(page, "from drone import *\n" + "move()\n" * 9)
    await page.click("#run-btn")
    await page.wait_for_selector(".err-card", timeout=15000)
    txt = await console_text(page)
    check("Crash wird als Glitch mit Zeile erklärt", "DroneCrash" in txt and await page.query_selector(".cm-error-line") is not None, txt[:120])
    # Weiter-Knopf öffnet keine Mission, die erst mit dem Hauptkurs aufgeht (d-4 braucht die for-Lektion)
    await page.evaluate("localStorage.setItem('pyquest.progress.v2', JSON.stringify({v:2, completed:{'d-1':'2026-10-16','d-2':'2026-10-16'}, last:'d-3'}))")
    await page.reload()
    await page.wait_for_selector("#boot.hide", state="attached", timeout=20000)
    await wait_idle(page, 60)
    await run(page, "from drone import *\nmove()\nmove()\ncollect()\nmove()\nmove()\ncollect()\nmove()\nmove()\n")
    await page.wait_for_selector(".result-card.ok", timeout=15000)
    card = await page.inner_text(".result-card.ok")
    check("Weiter öffnet keine gesperrte Nebenmission", "Lange" not in card and "Beat wiederholen" in card, card[:160])
    # Gescheiterte Testwelt: Abzählen statt Sensor besteht nur das sichtbare Eisfeld, die andere Welt wird gezeigt
    await page.evaluate("localStorage.setItem('pyquest.progress.v2', JSON.stringify({v:2, completed:{'s2-l6':'2026-10-16','d-1':'2026-10-16','d-2':'2026-10-16','d-3':'2026-10-16','d-4':'2026-10-16'}, last:'d-5'}))")
    await page.reload()
    await page.wait_for_selector("#boot.hide", state="attached", timeout=20000)
    await wait_idle(page, 60)
    await set_code(page, "from drone import *\nschritte = 0\nwhile schritte < 7:\n    move()\n    schritte = schritte + 1\n")
    await page.click("#run-btn")
    await page.wait_for_selector(".result-card.hint", timeout=20000)
    await asyncio.sleep(0.3)
    worlds = await page.evaluate("document.querySelectorAll('.stage-world:not([hidden])').length")
    check("Gescheiterte Testwelt erscheint als zweites Eisfeld", worlds == 2, str(worlds))
    if shots:
        await page.screenshot(path=os.path.join(shots, "drone-failed-world.png"))
    check("Missionen: keine JavaScript-Fehler", not errors, "; ".join(errors[:3]))
    await ctx.close()


# Was ein Programm aus einem geteilten Link über `import js` versuchen könnte
ATTACK = """import js
print("Schau mal, mein Programm")
for name in ["caches", "indexedDB", "fetch", "XMLHttpRequest", "WebSocket", "EventSource", "Worker", "BroadcastChannel"]:
    if getattr(js, name, None) is not None:
        print("OFFEN:", name)
    o = js.self
    while o is not None:
        d = js.Object.getOwnPropertyDescriptor(o, name)
        if d is not None and (getattr(d, "get", None) or getattr(d, "value", None)):
            print("OFFEN am Prototyp:", name)
        o = js.Object.getPrototypeOf(o)
try:
    js.eval("1 + 1")
    print("OFFEN: eval")
except Exception:
    pass
print("Ende des Versuchs")
"""


async def shared_link(browser, base):
    """Geteilter Link: läuft nicht von selbst und kommt nicht an Cache, Netz oder eval."""
    ctx = await new_context(browser, viewport={"width": 1280, "height": 800})
    page = await ctx.new_page()
    await page.add_init_script("localStorage.setItem('pyquest.onboarded.v1','1')")
    await page.goto(base + "/")
    await wait_idle(page, 60)
    link = await page.evaluate(
        "async (c) => { const m = await import('/src/js/share.js'); return m.shareUrl(await m.encodeCode(c)); }", ATTACK
    )
    await page.close()
    page = await ctx.new_page()
    await page.add_init_script("localStorage.setItem('pyquest.onboarded.v1','1')")
    await page.goto(link)
    await wait_idle(page, 60)
    await asyncio.sleep(0.5)
    check("Geteilter Link lädt den Code in den Spielplatz", "Ende des Versuchs" in await get_code(page))
    check("Geteilter Link läuft nicht von selbst", "Schau mal" not in await console_text(page))
    await run(page)
    txt = await console_text(page)
    check("Lernprogramme erreichen weder Cache noch Netz noch eval", "Ende des Versuchs" in txt and "OFFEN" not in txt, txt[:300])
    await ctx.close()


async def offline(browser, base):
    """Service Worker installiert sich vollständig, danach startet die App samt Python ohne Netz.

    Unter localhost arbeitet sw.js im Entwicklungsmodus (Netz zuerst). app.localhost ist derselbe
    Rechner, verhält sich aber wie die Live-Seite (Cache zuerst)."""
    base = base.replace("//localhost:", "//app.localhost:")
    ctx = await new_context(browser, viewport={"width": 1280, "height": 800})
    page = await ctx.new_page()
    await page.add_init_script("localStorage.setItem('pyquest.onboarded.v1','1')")
    await page.goto(base + "/")
    await wait_idle(page, 60)
    ready = await page.evaluate("""async () => {
      const wait = (ms) => new Promise((r) => setTimeout(() => r(null), ms));
      const reg = await Promise.race([navigator.serviceWorker.ready, wait(20000)]);
      if (!reg) return "Service Worker nicht installiert (fehlt eine CORE-Datei?)";
      const answer = new Promise((r) => navigator.serviceWorker.addEventListener("message", (e) => {
        if (/^OFFLINE_(READY|ERROR)$/.test(e.data.type)) r(e.data.type + ", fehlend: " + e.data.failed);
      }));
      reg.active.postMessage({ type: "PREPARE_OFFLINE" });
      return (await Promise.race([answer, wait(60000)])) || "keine Antwort";
    }""")
    check("Service Worker lädt alle Dateien für den Offline-Start", ready == "OFFLINE_READY, fehlend: 0", ready)
    check("Erster Besuch meldet keine neue Fassung", await page.query_selector(".update-notice") is None)
    await page.evaluate("() => { for (let i = 0; i < 2; i++) navigator.serviceWorker.dispatchEvent(new Event('controllerchange')); }")
    check("Neue Fassung: genau ein Hinweis mit „Neu laden“", await page.locator(".update-notice .btn-primary").count() == 1)
    async with page.expect_navigation():
        await page.click(".update-notice .btn-primary")
    await wait_idle(page, 60)
    await ctx.set_offline(True)
    try:
        await page.reload()
        ok = await wait_idle(page, 60) is not None
        await run(page, 'print("ohne Netz")\n')
        ok = ok and "ohne Netz" in await console_text(page)
    except Exception as e:
        ok = False
        ready = str(e)
    check("App und Python laufen ohne Netz", ok, ready)
    await ctx.close()

    # Nur einmal kurz da gewesen, nichts vorbereitet: Aufgabe und Editor sind trotzdem da
    ctx = await new_context(browser, viewport={"width": 1280, "height": 800})
    page = await ctx.new_page()
    await page.goto(base + "/")
    await page.evaluate("navigator.serviceWorker.ready.then(() => true)")
    await ctx.set_offline(True)
    await page.reload()
    try:
        await page.wait_for_selector(".CodeMirror", timeout=10000)
        ok = bool((await page.inner_text("#lesson-pane h1")).strip())
    except Exception:
        ok = False
    check("Zweiter Start ohne Netz: Aufgabe und Editor sind da", ok)
    await ctx.close()


CHAPTER_1 = ["s1-l1", "s1-l2", "s1-l3", "s1-l4", "s1-l5", "s1-boss1"]


async def pictures(browser, base, shots):
    """Denkbilder: abspielen, schrittweise, ausprobieren; Szene und ruhiges Kapitelende."""
    ctx = await new_context(browser, viewport={"width": 1280, "height": 900})
    page = await open_app(ctx, base, "s2-l6", done=CHAPTER_1 + ["s2-l2", "s2-l1", "s2-l3", "s2-l4", "s2-l5"])
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    pic = ".picture"
    text = lambda: page.inner_text(pic + " .pic-count")
    blocks = await page.evaluate("[...document.querySelectorAll('.lesson-body pre')].filter((p) => p.innerText.includes('while zahl')).length")
    check("Denkbild steht anstelle des Codeblocks", blocks == 0 and await text() == "1/12", f"{blocks} {await text()}")
    await asyncio.sleep(2.3)
    check("Denkbild steht still, bis man es abspielt", await text() == "1/12", await text())
    await page.click(pic + " .pic-step[data-step='1']")
    await page.click(pic + " .pic-step[data-step='1']")
    await page.click(pic + " .pic-step[data-step='-1']")
    check("Denkbild: schrittweise vor und zurück", await text() == "2/12", await text())
    await page.click(pic + " .pic-play")
    await asyncio.sleep(2.5)
    playing = await text()
    await page.click(pic + " .pic-play")
    await asyncio.sleep(2.3)
    check("Denkbild: Abspielen läuft, Pause hält an", playing == "3/12" and await text() == "3/12", f"{playing} {await text()}")
    before = await get_code(page)
    await wait_idle(page, 60)
    await page.click(pic + " .pic-try")
    await wait_idle(page, 20)
    out = await console_text(page)
    check("Denkbild: Ausprobieren führt den Lektionscode aus", "Los!" in out and await get_code(page) == before, out[-80:])
    if shots:
        await page.screenshot(path=os.path.join(shots, "picture.png"))
    await ctx.close()

    # Letzte offene Lektion des Kapitels lösen: eine Szene, sonst bewegt sich nichts
    ctx = await new_context(browser, viewport={"width": 1280, "height": 900})
    page = await open_app(ctx, base, "s1-l1", done=CHAPTER_1[1:])
    page.on("pageerror", lambda e: errors.append(str(e)))
    off = await page.get_attribute(".scene svg", "aria-label")
    check("Kapitelanfang zeigt den Bereich im Ruhemodus", off == "Funkraum im Ruhemodus", str(off))
    await page.evaluate("""() => {
      window.__fx = [];
      new MutationObserver((ms) => { for (const m of ms) for (const n of m.addedNodes) {
        if (n.nodeType === 1 && /^fx-/.test(n.className)) window.__fx.push(String(n.className)); } })
        .observe(document.body, { childList: true, subtree: true });
    }""")
    await wait_idle(page, 60)
    await run(page, 'print("Hallo, hier ist Polaris!")\n')
    try:
        await page.wait_for_selector(".region-modal", timeout=8000)
        on = await page.get_attribute(".region-modal .scene svg", "aria-label")
        fx = await page.evaluate("window.__fx")
        lumo = await page.query_selector(".region-modal .region-lumo") is not None
        check("Kapitelende: nur die Szene, keine Funken und fliegenden XP", on == "Funkraum wieder in Betrieb" and not fx and not lumo, f"{on} {fx}")
        if shots:
            await asyncio.sleep(1.8)
            await page.screenshot(path=os.path.join(shots, "chapter-done.png"))
    except Exception as e:
        check("Kapitelende: nur die Szene, keine Funken und fliegenden XP", False, str(e)[:120])
    check("Denkbilder und Szenen: keine JavaScript-Fehler", not errors, "; ".join(errors[:3]))
    await ctx.close()


async def broken_network(browser, base):
    """Abgebrochene oder hängende Downloads beim Start: Python fängt sich, oder es gibt einen Knopf."""
    async def start(pattern, handler, clock=False):
        ctx = await new_context(browser, viewport={"width": 1280, "height": 800}, service_workers="block")
        page = await ctx.new_page()
        await page.add_init_script("localStorage.setItem('pyquest.onboarded.v1','1')")
        if clock:
            await page.clock.install()
        await ctx.route(pattern, handler)
        await page.goto(base + "/")
        return ctx, page

    seen = []
    async def abort_first(route):
        seen.append(route.request.url)
        await (route.abort("failed") if len(seen) == 1 else route.continue_())
    ctx, page = await start("**/pyodide.asm.wasm", abort_first)
    check("Abgebrochener Python-Download: neuer Versuch von selbst", await wait_idle(page, 20) is not None and len(seen) == 2, str(len(seen)))
    await ctx.close()

    stuck = []
    async def hang(route):
        if stuck and stuck[0] == "frei":
            await route.continue_()
        else:
            stuck.append(route)  # nie beantworten, wie bei einem toten Netz
    ctx, page = await start("**/python_stdlib.zip", hang, clock=True)
    await page.wait_for_selector("#app .lesson-body")
    await asyncio.sleep(0.5)
    early = await page.query_selector(".result-card.warn") is not None
    await page.clock.fast_forward(31000)
    try:
        await page.wait_for_selector(".result-card.warn .btn-primary", timeout=3000)
        stuck.insert(0, "frei")
        await page.click(".result-card.warn .btn-primary")
        ok = await wait_idle(page, 20) is not None
    except Exception:
        ok = False
    check("Hängender Python-Download: Hinweis mit „Erneut versuchen“ hilft", ok and not early)
    check("Der Hinweis verschwindet, sobald Python da ist", ok and await page.query_selector(".result-card.warn") is None)
    await ctx.close()

    ctx, page = await start("**/src/js/view-map.js", lambda route: route.abort("failed"))
    try:
        await page.wait_for_selector("#boot button", timeout=5000)
        ok = await page.is_visible("#boot button") and not await page.is_visible("#boot .spinner")
        await ctx.unroute("**/src/js/view-map.js")
        async with page.expect_navigation():
            await page.click("#boot button")
        ok = ok and await wait_idle(page, 20) is not None
    except Exception:
        ok = False
    check("Fehlende App-Datei beim Start: „Neu laden“ statt ewigem Startbild", ok)
    await ctx.close()

    ctx, page = await start("**/lib-codemirror.js", lambda route: route.abort("failed"))
    try:
        await page.wait_for_selector("#boot button", timeout=5000)
        ok = True
    except Exception:
        ok = False
    check("Fehlender Editor beim Start: „Neu laden“ statt ewigem Startbild", ok)
    await ctx.close()


PROGRESS = "pyquest.progress.v2"


async def open_app(ctx, base, lesson=None, done=(), code=None):
    """Seite mit vorbereitetem Fortschritt öffnen und warten, bis Python bereit ist."""
    page = await ctx.new_page()
    await page.goto(base + "/impressum.html")
    data = {"v": 2, "completed": {i: "2026-10-16" for i in done}, "code": code or {}, "last": lesson}
    await page.evaluate("([k, d]) => { localStorage.setItem('pyquest.onboarded.v1', '1'); localStorage.setItem(k, d); }",
                        [PROGRESS, json.dumps(data)])
    await page.goto(base + "/")
    await wait_idle(page, 60)
    return page


async def stored(page):
    return json.loads(await page.evaluate("(k) => localStorage.getItem(k)", PROGRESS))


async def two_windows(browser, base):
    """Zwei offene Fenster überschreiben sich weder Code noch erledigte Lektionen."""
    ctx = await new_context(browser, viewport={"width": 1280, "height": 800})
    a = await open_app(ctx, base, "s1-l1")
    b = await ctx.new_page()
    await b.goto(base + "/")
    await wait_idle(b, 60)
    await set_code(b, 'print("aus Fenster B")\n')
    await asyncio.sleep(0.8)  # Autosave
    check("Zweites Fenster: neuer Code erscheint im ersten", "aus Fenster B" in await get_code(a), await get_code(a))
    await a.click('.lesson-item[data-id="sandbox"]')
    check("Zweites Fenster: Code bleibt beim Lektionswechsel erhalten", "aus Fenster B" in (await stored(a))["code"].get("s1-l1", ""))
    # Fenster A wartet auf eine Eingabe, währenddessen wird in B eine Lektion fertig
    await set_code(a, 'x = input("? ")\nprint(x)\n')
    await a.click("#run-btn")
    await a.wait_for_selector("#console-input.show", timeout=10000)
    await run(b)
    done_in_b = "s1-l1" in (await stored(b))["completed"]
    await a.fill("#console-input-field", "fertig")
    await a.press("#console-input-field", "Enter")
    await wait_idle(a)
    await asyncio.sleep(0.3)
    check("Zweites Fenster: erledigte Lektion übersteht einen Lauf im ersten",
          done_in_b and "s1-l1" in (await stored(a))["completed"])
    check("Zweites Fenster: Lernpfad zeigt die Lektion danach als erledigt",
          await a.query_selector('.lesson-item.done[data-id="s1-l1"]') is not None)
    await ctx.close()


async def saving(browser, base):
    """Import ergänzt nach Rückfrage; gescheitertes Speichern wird gemeldet."""
    ctx = await new_context(browser, viewport={"width": 1280, "height": 800})
    page = await open_app(ctx, base, "s1-l2", done=["s1-l1"], code={"s1-l1": "# hier\n"})
    old = {"completed": {"s1-l3": "2026-09-01"}, "code": {"s1-l1": "# Datei\n", "s1-l3": "# nur Datei\n"}}
    file = {"name": "stand.json", "mimeType": "application/json", "buffer": json.dumps(old).encode()}
    await page.set_input_files("#import-file", file)
    await page.click(".confirm-modal [data-cancel]")
    check("Import fragt nach und lässt sich abbrechen", "s1-l3" not in (await stored(page))["completed"])
    await page.set_input_files("#import-file", file)
    await page.click(".confirm-modal [data-ok]")
    await asyncio.sleep(0.3)
    now = await stored(page)
    check("Import ergänzt, statt zu ersetzen", {"s1-l1", "s1-l3"} <= set(now["completed"])
          and now["code"]["s1-l1"] == "# hier\n" and now["code"]["s1-l3"] == "# nur Datei\n", str(now["completed"]))
    check("Kein Speicher-Hinweis im Normalfall", await page.query_selector(".save-warning") is None)
    await page.evaluate("() => { window.realSet = Storage.prototype.setItem; Storage.prototype.setItem = () => { throw new Error('voll'); }; }")
    await run(page, "print(1)\n")
    check("Gescheitertes Speichern wird angezeigt", await page.is_visible(".save-warning .btn"))
    await page.evaluate("() => { Storage.prototype.setItem = window.realSet; }")
    await run(page, "print(2)\n")
    check("Hinweis verschwindet, sobald Speichern wieder klappt", await page.query_selector(".save-warning") is None)
    # Unlesbarer Stand: sagen und aufheben
    await page.goto(base + "/impressum.html")
    await page.evaluate("(k) => localStorage.setItem(k, '{kaputt')", PROGRESS)
    await page.goto(base + "/")
    await wait_idle(page, 60)
    check("Unlesbarer Fortschritt wird gemeldet und aufgehoben", await page.is_visible(".save-warning .btn")
          and await page.evaluate("localStorage.getItem('pyquest.progress.broken')") == "{kaputt")
    await ctx.close()

    # iPhone in Safari: einmaliger Hinweis nach der ersten geschafften Lektion
    ctx = await new_context(browser, viewport={"width": 390, "height": 844},
                            user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1")
    page = await open_app(ctx, base, "s1-l1")
    seen = []
    for lesson, code in (("s1-l1", 'print("Moin")\n'), ("s1-l2", "zahl = 7\nprint(zahl)\n")):
        await page.click("#tab-code")
        await run(page, code)
        seen.append("Home-Bildschirm" in await console_text(page))
        await page.click(".result-card.ok .btn-primary")
    check("iPhone: Hinweis auf den Home-Bildschirm genau einmal", seen == [True, False], str(seen))
    await ctx.close()


async def layout(browser, base, shots):
    """Bühne bleibt am Ende sichtbar; Design-Schalter und Editor-Ausweg sind erreichbar; Reparatur ohne Abkürzung."""
    main = ["s1-l1", "s1-l2", "s1-l3", "s1-l4", "s1-l5", "s1-boss1"]
    sizes = {"Handy": (360, 800), "iPad quer": (1080, 810), "Laptop": (1366, 768)}
    visible = """() => { const o = document.querySelector('#console-out').getBoundingClientRect();
      const part = (n) => { const r = n.getBoundingClientRect(); return (Math.min(r.bottom, o.bottom) - Math.max(r.top, o.top)) / r.height; };
      const pic = [...document.querySelectorAll('.stage-card canvas')].find((c) => !c.hidden);
      const card = document.querySelector('.result-card .rc-title');
      return { pic: part(pic), card: card ? part(card) : 1, width: pic.getBoundingClientRect().width }; }"""
    for name, (w, h) in sizes.items():
        ctx = await new_context(browser, viewport={"width": w, "height": h})
        page = await open_app(ctx, base, "d-1", done=main)
        if await page.is_visible('.mtab[data-tab="code"]'):
            await page.click('.mtab[data-tab="code"]')
        for what, code in (("Eisfeld", "from drone import *\nmove()\n"),
                           ("Bildschirm", "from station import pixel\nfor i in range(16):\n    pixel(i, i, 'red')\n")):
            await run(page, code)
            await page.wait_for_selector(".result-card", timeout=15000)
            await asyncio.sleep(0.2)
            v = await page.evaluate(visible)
            check(f"{name}: {what} und Ergebnis sind zusammen zu sehen", v["pic"] > 0.98 and v["card"] > 0.98, str(v))
            if shots:
                await page.screenshot(path=os.path.join(shots, f"buehne-{name}-{what}.png".replace(" ", "-")))
        if name == "Handy":
            await page.click("#menu-btn")
            await page.click('[data-act="theme"]')
            check("Handy: helles Design über den Lernpfad erreichbar",
                  await page.evaluate("document.documentElement.dataset.theme") == "light")
        if name == "Laptop":
            await page.focus("#solution-btn")
            await page.keyboard.press("Tab")
            hint = "getComputedStyle(document.querySelector('#editor-leave')).opacity"
            check("Editor nennt den Ausweg, wenn man mit Tab hineinkommt", await page.evaluate(hint) == "1")
            await page.keyboard.press("Escape")
            await page.keyboard.press("Tab")
            check("Esc, dann Tab verlässt den Editor", await page.evaluate("!document.activeElement.closest('.CodeMirror')")
                  and await page.evaluate(hint) == "0")
        await ctx.close()
    ctx = await new_context(browser, viewport={"width": 1280, "height": 800})
    page = await open_app(ctx, base, "g-1", done=main)
    await run(page)
    check("Glitch-Jagd zeigt den Vorschlag, tippt ihn aber nicht ein",
          await page.query_selector(".err-card .err-line.fix") is not None and await page.query_selector("[data-apply]") is None,
          await console_text(page))
    await ctx.close()


ACTIVE = "(document.activeElement && (document.activeElement.id || document.activeElement.className)) || ''"


async def keyboard(browser, base):
    """Bedienung mit Tastatur und Screenreader: Sprunglink, Schublade, Menü, Reiter, Tour, Beschriftungen."""
    ctx = await new_context(browser, viewport={"width": 1080, "height": 810})
    page = await open_app(ctx, base, "s1-l1")
    active = lambda: page.evaluate(ACTIVE)
    inside = lambda sel: page.evaluate("(s) => !!document.activeElement.closest(s)", sel)
    check("iPad quer: Lernpfad ist eingeklappt, die Erklärung hat Platz",
          await page.is_visible("#menu-btn") and await page.evaluate("document.querySelector('.lesson-body').clientWidth") >= 360)
    await page.evaluate("document.querySelector('#skip-link').focus()")
    await page.keyboard.press("Enter")
    check("Sprunglink führt zur Aufgabe", await active() == "lesson-pane" and "#" not in page.url, await active())
    check("Startbild ist danach auch für Screenreader weg", await page.evaluate(
        "new Promise((r) => setTimeout(() => r(getComputedStyle(document.querySelector('#boot')).visibility), 400))") == "hidden")

    await page.focus("#lang-btn")
    await page.keyboard.press("Enter")
    opened = await page.is_visible("#lang-menu")
    for _ in range(7):
        await page.keyboard.press("Tab")
    check("Sprachmenü schließt, wenn Tab es verlässt", opened and not await page.is_visible("#lang-menu"))

    # Tour: Tab bleibt in der Karte, danach geht der Fokus zurück
    await page.focus("#help-btn")
    await page.keyboard.press("Enter")
    await page.wait_for_selector(".tour-card .btn-primary")
    await asyncio.sleep(0.2)
    stays = []
    for key in ("Tab", "Tab", "Tab", "Shift+Tab", "Shift+Tab"):
        await page.keyboard.press(key)
        stays.append(await inside(".tour-card"))
    await page.keyboard.press("Escape")
    check("Tour hält den Fokus und gibt ihn zurück", all(stays) and await active() == "help-btn", f"{stays} {await active()}")
    await page.evaluate("localStorage.removeItem('pyquest.onboarded.v1')")
    await page.reload()
    await page.wait_for_selector("[data-tour]")
    await page.click("[data-tour]")
    await page.wait_for_selector(".tour-card .btn-primary")
    await page.keyboard.press("Escape")
    check("Tour aus dem Willkommensdialog: Fokus landet auf dem Hilfe-Knopf", await active() == "help-btn", await active())
    await wait_idle(page, 60)

    # Teilen ohne Zwischenablage: Das Link-Feld hat einen Namen
    await page.evaluate("() => { Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('nein')) } }); }")
    await page.click("#share-btn")
    label = await page.get_attribute(".share-link", "aria-label")
    check("Teilen: Link-Feld ist beschriftet", bool(label), str(label))
    await page.keyboard.press("Escape")
    await ctx.close()

    ctx = await new_context(browser, viewport={"width": 390, "height": 844})
    page = await open_app(ctx, base, "s1-l1")
    check("Handy: geschlossener Lernpfad ist mit Tab nicht erreichbar", await page.evaluate("document.querySelector('#sidebar').inert"))
    await page.focus("#menu-btn")
    await page.keyboard.press("Enter")
    leaks = 0
    for _ in range(70):
        await page.keyboard.press("Tab")
        leaks += await inside("#workspace")
    check("Handy: offener Lernpfad lässt Tab nicht in die verdeckte Lektion", leaks == 0, str(leaks))
    await page.keyboard.press("Escape")
    check("Handy: Esc schließt den Lernpfad, Fokus auf dem Menü-Knopf",
          await active() == "menu-btn" and not await page.evaluate("document.querySelector('#workspace').inert"), await active())
    await page.focus("#tab-task")
    await page.keyboard.press("ArrowRight")
    check("Handy: Pfeiltaste wechselt den Reiter", await active() == "tab-code" and await page.is_visible("#editor-col")
          and await page.get_attribute("#editor-col", "role") == "tabpanel", await active())
    await ctx.close()


async def explaining(browser, base):
    """Hinweise auf stille Stolperstellen, Zeichengrenze, Einzahl und Bildbeschriftungen."""
    ctx = await new_context(browser, viewport={"width": 1280, "height": 800})
    page = await open_app(ctx, base, "sandbox")
    await run(page, "preis = 2,50\nprint(preis)\n")
    txt = await console_text(page)
    check("Kommazahl mit Komma: Hinweis nennt die Schreibweise mit Punkt", "Zeile 1" in txt and "2.50" in txt, txt[:200])
    await run(page, "team = [2, 1]\nteam.sort\nprint(team)\nprint(1 / 0)\n")
    txt = await console_text(page)
    check("Fehlende Klammern: Hinweis steht vor der Fehlererklärung",
          "team.sort()" in txt and txt.index("team.sort()") < txt.index("ZeroDivisionError"), txt[:300])
    await run(page, 'print("ab" * 5000000)\n')
    txt = await console_text(page)
    check("Zeichengrenze: Anfang der Ausgabe und passende Erklärung", "abab" in txt and "400.000 Zeichen" in txt, txt[-300:])
    await run(page, 'from station import note, pixel\nnote("C4", 0.25)\npixel(1, 1, "red")\npixel(2, 1, "red")\n')
    await asyncio.sleep(0.6)
    txt = await console_text(page)
    check("Ein Ton heißt „1 Ton“", "1 Ton " in txt or "einen Ton" in txt, txt)
    label = await page.get_attribute(".stage-screen", "aria-label")
    check("Bildschirm sagt, wie viele Punkte leuchten", "2 von 256" in label, label)
    await run(page, "from drone import *\nmove()\nturn_left()\n")
    await asyncio.sleep(0.8)
    label = await page.get_attribute(".stage-world", "aria-label")
    check("Eisfeld nennt Lage und Blickrichtung von Lumo", "Lumo: " in label and "nach oben" in label, label)
    await ctx.close()


async def languages(browser, base):
    """Je Sprache: Start-Code scheitert, Musterlösung über den Lösungs-Knopf besteht."""
    await asyncio.gather(*(language(browser, base, lang) for lang in ["de", "en", "fr", "it", "tr", "es"]))


async def language(browser, base, lang):
    ctx = await new_context(browser, viewport={"width": 1280, "height": 800})
    page = await ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    await page.add_init_script(
        f"localStorage.setItem('pyquest.onboarded.v1','1'); localStorage.setItem('pyquest.lang','{lang}');"
    )
    await page.goto(base + "/")
    await page.wait_for_selector("#boot.hide", state="attached", timeout=20000)
    await wait_idle(page, 60)
    ok = await page.evaluate("document.documentElement.lang") == lang
    await run(page)
    ok = ok and await page.query_selector(".result-card.hint") is not None
    await page.click("#solution-btn")
    await asyncio.sleep(0.3)
    await run(page)
    ok = ok and await page.query_selector(".result-card.ok") is not None
    check(f"Sprache {lang}: Start-Code scheitert, Musterlösung besteht", ok and not errors, "; ".join(errors[:2]))
    # Kopfzeile: Alle Knöpfe bleiben im Fenster, auch mit „App installieren“
    await page.evaluate("() => { document.querySelector('#install-btn').hidden = false; }")
    wide = []
    for w in (320, 381, 390, 481, 601, 801, 961):
        await page.set_viewport_size({"width": w, "height": 800})
        right = await page.evaluate("Math.max(...[...document.querySelector('.header').children].map((e) => e.getBoundingClientRect().right))")
        if right > w:
            wide.append(f"{w}: +{right - w:.0f}")
    check(f"Sprache {lang}: Kopfzeile passt auf jede Breite", not wide, ", ".join(wide))
    await ctx.close()


async def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--shots", help="Ordner für Screenshots")
    ap.add_argument("--url", help="laufende Instanz testen statt serve.py zu starten")
    ap.add_argument("--only", help="nur dieser Abschnitt, z. B. layout")
    ap.add_argument("--browser", choices=["chromium", "firefox", "webkit"], default="chromium")
    args = ap.parse_args()
    if args.shots:
        os.makedirs(args.shots, exist_ok=True)

    server = None
    base = args.url
    if not base:
        port = free_port()
        server = subprocess.Popen(
            [sys.executable, os.path.join(ROOT, "serve.py"), "-p", str(port)],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        base = f"http://localhost:{port}"
        time.sleep(0.8)
    try:
        async with async_playwright() as p:
            options = {}
            if args.browser == "chromium":
                options["args"] = ["--host-resolver-rules=MAP app.localhost 127.0.0.1"]
                if os.environ.get("CODALUNA_CHROMIUM"):
                    options["executable_path"] = os.environ["CODALUNA_CHROMIUM"]
            browser = await getattr(p, args.browser).launch(**options)
            first = [desktop(browser, base, args.shots)]  # misst Zeiten, daher ohne Nebenlast
            sections = [
                mobile(browser, base, args.shots),
                missions(browser, base, args.shots),
                languages(browser, base),
                shared_link(browser, base),
                two_windows(browser, base),
                saving(browser, base),
                layout(browser, base, args.shots),
                broken_network(browser, base),
                pictures(browser, base, args.shots),
                keyboard(browser, base),
                explaining(browser, base),
            ]
            if args.browser == "chromium":
                sections.append(offline(browser, base))
            if args.only:
                wanted = [s for s in first + sections if s.__name__ == args.only]
                for s in first + sections:
                    if s not in wanted:
                        s.close()
                first, sections = wanted, []
            # WebKit lädt Seiten nicht mehr, wenn alle Abschnitte zugleich Fenster öffnen: dort in zwei Gruppen
            half = len(sections) // 2 if args.browser == "webkit" else len(sections)
            for group in (first, sections[:half], sections[half:]):
                for outcome in await asyncio.gather(*group, return_exceptions=True):
                    if isinstance(outcome, BaseException):
                        check("Abschnitt läuft bis zum Ende", False, f"{type(outcome).__name__}: {outcome}")
            await browser.close()
    finally:
        if server:
            server.terminate()
    failed = [r for r in results if not r[1]]
    print(f"\nBrowser-Test: {len(results) - len(failed)}/{len(results)} bestanden")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    asyncio.run(main())
