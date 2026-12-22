# Dashboard für Portfolio Performance

[English](README.md) · [Français](README.fr.md) · **Deutsch**

Installierbare Web-App (PWA), die eine [Portfolio-Performance](https://www.portfolio-performance.info)-Datei (binär oder XML) liest und Performance, Vermögensaufteilung, Risiko, Vermögensaufstellung, Zahlungen und Gebühren, Backtest, Projektion und eine Konsistenzprüfung anzeigt. Deutsch, Englisch und Französisch.

Unabhängiges Werkzeug, nicht mit dem Projekt Portfolio Performance verbunden.

## Datenschutz

- **Keine Daten in diesem Repository.** Der Code enthält weder Portfolio noch Beträge oder Kontonamen. Die `.gitignore` sperrt `*.portfolio`- und `*.xml`-Dateien.
- **Deine Datei verlässt das Gerät nicht.** Sie wird im Browser gelesen. Die Sicherheitsrichtlinie der Seite erlaubt Netzwerkanfragen nur an eine `*.workers.dev`-Adresse, und nur die optionalen Live-Kurse nutzen eine (siehe unten); Schrift und Diagrammbibliothek liegen im Repository.
- **Nur lokale Speicherung.** Die zuletzt geöffnete Datei bleibt im Browserspeicher des Geräts (IndexedDB), damit die App direkt mit ihr startet. Die Schaltfläche „Auf diesem Gerät gespeicherte Datei löschen“ auf dem Startbildschirm der App entfernt sie.
- Der Service Worker speichert nur die Dateien der App zwischen.

## Live-Kurse (optional)

Die App rechnet mit den Kursen deiner Datei. Um sie ohne Portfolio Performance zu aktualisieren, richte dein eigenes kostenloses Relais bei Cloudflare ein; es holt Schlusskurse von Yahoo Finance.

- **Was gesendet wird:** nur die Symbole der gehaltenen Wertpapiere (zum Beispiel `IWDA.AS,BTC-EUR`), vom Telefon an dein Relais und von dort an Yahoo. Nie Beträge, Stückzahlen oder Kontonamen. Das Relais speichert nichts.
- **Welches Symbol:** das Feld *Symbol* jedes Wertpapiers in PP, im Yahoo-Format (`IWDA.AS`, `VWCE.DE`). Kryptos mit dem Kursanbieter CoinGecko werden als `BTC-EUR` abgefragt. Ein Wertpapier ohne Yahoo-Kurs behält die Kurse der Datei.

1. Lege ein kostenloses Konto auf [dash.cloudflare.com](https://dash.cloudflare.com) an.
2. *Workers & Pages › Create › Create Worker*, gib ihm einen Namen (zum Beispiel `pp-quotes`), dann *Deploy*.
3. *Edit code*, ersetze alles durch den Inhalt von [`relay/worker.js`](relay/worker.js) und trage in `ALLOWED_ORIGINS` die Adresse deiner App ein, zum Beispiel `['https://dein-benutzername.github.io']`. *Deploy*.
4. Kopiere die Adresse des Workers (`https://pp-quotes.<deine-subdomain>.workers.dev`).
5. In der App: ⚙ › **Live-Kurse**, Adresse einfügen, dann **Kurse aktualisieren**. Mit *Beim Öffnen aktualisieren* aktualisieren sich die Kurse von selbst.

Geladene Kurse bleiben auf dem Gerät und ergänzen die der Datei; **Geladene Kurse vergessen** löscht sie.

## Auf GitHub Pages installieren

1. Lege auf GitHub ein Repository an (zum Beispiel `ppdash`). Mit einem kostenlosen Konto braucht GitHub Pages ein **öffentliches** Repository: Das ist unbedenklich, es enthält nur Code.
2. Lade alle Dateien dieses Ordners in das Stammverzeichnis des Repositorys hoch (*Add file › Upload files*), auch die Ordner `fonts` und `icons`, `.gitignore` und `.nojekyll`.
3. Im Repository: *Settings › Pages › Build and deployment › Source: Deploy from a branch*, Branch `main`, Ordner `/ (root)`, dann *Save*.
4. Nach ein bis zwei Minuten erscheint die Adresse: `https://<dein-benutzername>.github.io/ppdash/`.

## Auf dem iPhone installieren

1. Öffne die Adresse in **Safari**.
2. Tippe auf *Teilen*, dann **Zum Home-Bildschirm**, dann *Hinzufügen*.
3. Öffne die App über das Symbol und wähle deine Datei in der App Dateien (iCloud Drive, Google Drive…).

Unter Android: Chrome › Menü › *App installieren*.

## Aktualisieren

Ersetze die Dateien im Repository durch die neue Version. Die App aktualisiert sich beim nächsten Öffnen (manchmal beim übernächsten).

## Lizenzen

Schrift IBM Plex Mono: SIL Open Font License (siehe `fonts/OFL-LICENSE.txt`). Bibliothek d3: ISC-Lizenz.
