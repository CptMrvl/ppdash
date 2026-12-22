# Dashboard für Portfolio Performance

[English](README.md) · [Français](README.fr.md) · **Deutsch**

Installierbare Web-App (PWA), die eine [Portfolio-Performance](https://www.portfolio-performance.info)-Datei (binär oder XML) liest und Performance, Vermögensaufteilung, Risiko, Vermögensaufstellung, Zahlungen und Gebühren, Backtest, Projektion und eine Konsistenzprüfung anzeigt. Deutsch, Englisch und Französisch.

Unabhängiges Werkzeug, nicht mit dem Projekt Portfolio Performance verbunden.

## Datenschutz

- **Keine Daten in diesem Repository.** Der Code enthält weder Portfolio noch Beträge oder Kontonamen. Die `.gitignore` sperrt `*.portfolio`- und `*.xml`-Dateien.
- **Nichts wird über das Netz gesendet.** Die Datei wird im Browser gelesen. Die Sicherheitsrichtlinie der Seite (`connect-src 'none'`) verbietet jede Netzwerkanfrage der Seite; Schrift und Diagrammbibliothek liegen im Repository.
- **Nur lokale Speicherung.** Die zuletzt geöffnete Datei bleibt im Browserspeicher des Geräts (IndexedDB), damit die App direkt mit ihr startet. Die Schaltfläche „Auf diesem Gerät gespeicherte Datei löschen“ auf dem Startbildschirm der App entfernt sie.
- Der Service Worker speichert nur die Dateien der App zwischen.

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
