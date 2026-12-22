# Ballast

A rebalancing and planning companion for [Portfolio Performance](https://www.portfolio-performance.info) files.

**English** · [Français](README.fr.md) · [Deutsch](README.de.md)

Installable web app (PWA) that reads a [Portfolio Performance](https://www.portfolio-performance.info) file (binary or XML) and helps you steer an allocation: gaps to target with tolerance bands, a contribution plan, which account and security the next contribution goes to, the cost of fees over your horizon, exit tax per account, a backtest comparing current, target and benchmark, and a projection after tax. Performance, risk and a consistency check are also there. English, French and German.

Independent tool, not affiliated with the Portfolio Performance project.

## Privacy

- **No data in this repository.** The code contains no portfolio, amount or account name. The `.gitignore` blocks `*.portfolio` and `*.xml` files.
- **Your file never leaves the device.** It is read in the browser. The page's security policy (`connect-src 'self'`) only allows requests to its own site; the live prices are read there (see below); only the optional live crypto asks CoinGecko; the font and the charting library are included in the repository.
- **Local memory only.** The last file opened is kept in the device's browser storage (IndexedDB) so the app opens straight onto it. The "Erase the file remembered on this device" button, on the app's start screen, deletes it.
- The service worker only caches the application's own files.

## Live prices

The app computes with the prices saved in your file, then updates them by itself, with no setting:

- **Shared price file.** A bot in this repository (GitHub Actions, free) fetches from Yahoo Finance, four times a day on weekdays, the prices of about 230 common securities listed in [`data/universe.txt`](data/universe.txt): popular ETFs in Paris, Frankfurt, Amsterdam, London, Milan and the US, the main European and US shares. It publishes them in clear in `data/public-quotes.json`. The app downloads the whole file from its own site and keeps what concerns you: **nothing is sent**, and the file says nothing about who holds what. To add a security, open an issue or a pull request on `data/universe.txt`.
- **Live crypto (option).** In ⚙ › *Live prices*, tick *Live crypto (CoinGecko)*: the app then asks CoinGecko for the prices of your cryptos, sending only their identifiers (for example `bitcoin`).
- **Rare securities (option, for your own copy of the repository).** For securities missing from the shared file, the app shows the list of their Yahoo symbols (*Securities missing from the shared file*). Paste it into a secret named **`PP_SYMBOLS`** (*Settings › Secrets and variables › Actions › New repository secret*): the bot then publishes their prices every hour, **encrypted** with a key derived from that list, in `data/quotes.enc`. The list stays secret and the bot's logs only show a count.

A safeguard leaves out any downloaded price more than 40% away from the file's last price (wrong security or unit): that security keeps the file's prices.

## Install on GitHub Pages

1. Create a repository on GitHub (for example `ppdash`). With a free account, GitHub Pages needs a **public** repository: this is safe, it only holds code.
2. Upload every file of this folder to the root of the repository (*Add file › Upload files*), including the `fonts` and `icons` folders, `.gitignore` and `.nojekyll`.
3. In the repository: *Settings › Pages › Build and deployment › Source: Deploy from a branch*, branch `main`, folder `/ (root)`, then *Save*.
4. After a minute or two, the address appears: `https://<your-username>.github.io/ppdash/`.

## Install on iPhone

1. Open the address in **Safari**.
2. Tap *Share*, then **Add to Home Screen**, then *Add*.
3. Open the app from its icon and pick your file in the Files app (iCloud Drive, Google Drive…).

On Android: Chrome › menu › *Install app*.

## Update

Replace the files of the repository with the new version. The app updates the next time it is opened (sometimes the time after).

## Licences

IBM Plex Mono font: SIL Open Font License (see `fonts/OFL-LICENSE.txt`). d3 library: ISC licence.
