# Ballast

Ein Werkzeug zum Steuern und Rebalancieren für Dateien von [Portfolio Performance](https://www.portfolio-performance.info).

[English](README.md) · [Français](README.fr.md) · **Deutsch**

Installierbare Web-App (PWA), die eine [Portfolio-Performance](https://www.portfolio-performance.info)-Datei (binär oder XML) liest und beim Steuern einer Aufteilung hilft: Abweichung vom Ziel mit Toleranzbändern, Sparplan, Konto und Wertpapier der nächsten Einzahlung, Kosten der Gebühren über deinen Anlagehorizont, Steuer beim Verkauf je Konto, Backtest von Aktuell, Ziel und Benchmark, Projektion nach Steuern. Performance, Risiko und Konsistenzprüfung gibt es weiterhin. Deutsch, Englisch und Französisch.

Unabhängiges Werkzeug, nicht mit dem Projekt Portfolio Performance verbunden.

## Datenschutz

- **Keine Daten in diesem Repository.** Der Code enthält weder Portfolio noch Beträge oder Kontonamen. Die `.gitignore` sperrt `*.portfolio`- und `*.xml`-Dateien.
- **Deine Datei verlässt das Gerät nicht.** Sie wird im Browser gelesen. Die Sicherheitsrichtlinie der Seite (`connect-src 'self'`) erlaubt nur Anfragen an die eigene Seite; dort liest die App die Live-Kurse (siehe unten); nur die Krypto-Option fragt CoinGecko; Schrift und Diagrammbibliothek liegen im Repository.
- **Nur lokale Speicherung.** Die zuletzt geöffnete Datei bleibt im Browserspeicher des Geräts (IndexedDB), damit die App direkt mit ihr startet. Die Schaltfläche „Auf diesem Gerät gespeicherte Datei löschen“ auf dem Startbildschirm der App entfernt sie.
- Der Service Worker speichert nur die Dateien der App zwischen.

## Live-Kurse

Die App rechnet mit den Kursen deiner Datei und aktualisiert sie dann selbst, ohne Einstellung:

- **Gemeinsame Kursdatei.** Ein Bot in diesem Repository (GitHub Actions, kostenlos) holt werktags viermal täglich bei Yahoo Finance die Kurse von rund 230 gängigen Wertpapieren aus [`data/universe.txt`](data/universe.txt): beliebte ETFs in Paris, Frankfurt, Amsterdam, London, Mailand und den USA, große europäische und US-Aktien. Er veröffentlicht sie unverschlüsselt in `data/public-quotes.json`. Die App lädt die ganze Datei von ihrer eigenen Seite und behält, was dich betrifft: **Nichts wird gesendet**, und die Datei verrät nicht, wer was hält. Um ein Wertpapier hinzuzufügen, eröffne ein *Issue* oder einen *Pull Request* zu `data/universe.txt`.
- **Live-Krypto (Option).** Unter ⚙ › *Live-Kurse* *Live-Krypto (CoinGecko)* ankreuzen: Die App fragt dann CoinGecko nach den Kursen deiner Kryptos und sendet nur deren Kennungen (zum Beispiel `bitcoin`).
- **Seltene Wertpapiere (Option, für deine eigene Kopie des Repositorys).** Für Wertpapiere, die in der gemeinsamen Datei fehlen, zeigt die App die Liste ihrer Yahoo-Symbole (*Wertpapiere, die in der gemeinsamen Datei fehlen*). Füge sie in ein Secret namens **`PP_SYMBOLS`** ein (*Settings › Secrets and variables › Actions › New repository secret*): Der Bot veröffentlicht dann stündlich ihre Kurse, **verschlüsselt** mit einem aus dieser Liste abgeleiteten Schlüssel, in `data/quotes.enc`. Die Liste bleibt geheim, und die Protokolle des Bots zeigen nur eine Anzahl.

Eine Sicherung verwirft jeden geladenen Kurs, der mehr als 40 % vom letzten Kurs der Datei abweicht (falsches Wertpapier oder falsche Einheit): Das Wertpapier behält dann die Kurse der Datei.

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
