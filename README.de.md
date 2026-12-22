# Dashboard für Portfolio Performance

[English](README.md) · [Français](README.fr.md) · **Deutsch**

Installierbare Web-App (PWA), die eine [Portfolio-Performance](https://www.portfolio-performance.info)-Datei (binär oder XML) liest und Performance, Vermögensaufteilung, Risiko, Vermögensaufstellung, Zahlungen und Gebühren, Backtest, Projektion und eine Konsistenzprüfung anzeigt. Deutsch, Englisch und Französisch.

Unabhängiges Werkzeug, nicht mit dem Projekt Portfolio Performance verbunden.

## Datenschutz

- **Keine Daten in diesem Repository.** Der Code enthält weder Portfolio noch Beträge oder Kontonamen. Die `.gitignore` sperrt `*.portfolio`- und `*.xml`-Dateien.
- **Deine Datei verlässt das Gerät nicht.** Sie wird im Browser gelesen. Die Sicherheitsrichtlinie der Seite (`connect-src 'self'`) erlaubt nur Anfragen an die eigene Seite; dort lesen die optionalen Live-Kurse die Kurse (siehe unten); Schrift und Diagrammbibliothek liegen im Repository.
- **Nur lokale Speicherung.** Die zuletzt geöffnete Datei bleibt im Browserspeicher des Geräts (IndexedDB), damit die App direkt mit ihr startet. Die Schaltfläche „Auf diesem Gerät gespeicherte Datei löschen“ auf dem Startbildschirm der App entfernt sie.
- Der Service Worker speichert nur die Dateien der App zwischen.

## Live-Kurse (optional)

Die App rechnet mit den Kursen deiner Datei. Damit sie ohne Portfolio Performance aktuell bleiben, holt ein Bot in diesem Repository (GitHub Actions, kostenlos) während der Handelszeiten stündlich (am Wochenende alle 6 Stunden) Schlusskurse von Yahoo Finance und veröffentlicht sie **verschlüsselt** in `data/quotes.enc`. Die App liest diese Datei von ihrer eigenen Seite und entschlüsselt sie auf dem Gerät.

- **Nichts zu installieren.** In der App: ⚙ › **Live-Kurse** › *Einschalten*, dann *Liste kopieren*: Sie enthält die Yahoo-Symbole der gehaltenen Wertpapiere (Feld *Symbol* in PP; Kryptos mit CoinGecko werden zu `BTC-EUR`).
- Im Repository: *Settings › Secrets and variables › Actions › New repository secret*, Name **`PP_SYMBOLS`**, Liste einfügen, *Add secret*. Der Bot läuft innerhalb einer Stunde, oder starte ihn sofort: *Actions › Cours › Run workflow*.
- **Datenschutz:** Die Liste bleibt in einem GitHub-Secret (nie öffentlich); die veröffentlichte Datei ist mit einem aus dieser Liste abgeleiteten Schlüssel verschlüsselt und verrät weder deine Wertpapiere noch ihre Kurse. Die Protokolle des Bots zeigen nur eine Anzahl. Die App kontaktiert keine andere Seite.
- Kaufst du ein neues Wertpapier, zeigt die App die neue Liste zum Einfügen ins Secret.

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
