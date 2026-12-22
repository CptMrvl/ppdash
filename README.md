# Dashboard for Portfolio Performance

**English** · [Français](README.fr.md) · [Deutsch](README.de.md)

Installable web app (PWA) that reads a [Portfolio Performance](https://www.portfolio-performance.info) file (binary or XML) and shows performance, allocation, risk, statement of assets, payments and fees, backtest, projection and a consistency check. English, French and German.

Independent tool, not affiliated with the Portfolio Performance project.

## Privacy

- **No data in this repository.** The code contains no portfolio, amount or account name. The `.gitignore` blocks `*.portfolio` and `*.xml` files.
- **Nothing is sent over the network.** The file is read in the browser. The page's security policy (`connect-src 'none'`) forbids any network request from the page; the font and the charting library are included in the repository.
- **Local memory only.** The last file opened is kept in the device's browser storage (IndexedDB) so the app opens straight onto it. The "Erase the file remembered on this device" button, on the app's start screen, deletes it.
- The service worker only caches the application's own files.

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
