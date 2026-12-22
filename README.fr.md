# Tableau de bord pour Portfolio Performance

[English](README.md) · **Français** · [Deutsch](README.de.md)

Application web installable (PWA) qui lit un fichier [Portfolio Performance](https://www.portfolio-performance.info) (binaire ou XML) et affiche performance, composition, risque, état des actifs, paiements et frais, backtest, projection et contrôle d'intégrité. Français, anglais, allemand.

Outil indépendant, non affilié au projet Portfolio Performance.

## Confidentialité

- **Aucune donnée dans ce dépôt.** Le code ne contient aucun portefeuille, montant ou nom de compte. Le `.gitignore` bloque les fichiers `*.portfolio` et `*.xml`.
- **Ton fichier ne quitte pas l'appareil.** Il est lu dans le navigateur. La politique de sécurité de la page n'autorise d'appel réseau que vers une adresse `*.workers.dev`, et seule l'option des cours en direct en utilise une (voir plus bas) ; police et bibliothèque de graphiques sont incluses dans le dépôt.
- **Mémoire locale uniquement.** Le dernier fichier ouvert est gardé dans le stockage du navigateur de l'appareil (IndexedDB) pour rouvrir l'app directement. Le bouton « Effacer le fichier mémorisé sur cet appareil », sur l'écran d'accueil de l'app, le supprime.
- Le service worker ne met en cache que les fichiers de l'application.

## Cours en direct (optionnel)

L'app calcule avec les cours enregistrés dans ton fichier. Pour les actualiser sans Portfolio Performance, déploie ton propre relais gratuit sur Cloudflare ; il récupère les cours de clôture sur Yahoo Finance.

- **Ce qui est envoyé :** uniquement les symboles des titres détenus (par exemple `IWDA.AS,BTC-EUR`), de ton téléphone à ton relais, puis de ton relais à Yahoo. Jamais de montants, de quantités ni de noms de comptes. Le relais ne conserve rien.
- **Quel symbole :** le champ *Symbole* de chaque titre dans PP, au format Yahoo (`IWDA.AS`, `VWCE.DE`). Les cryptos suivies par CoinGecko sont demandées sous la forme `BTC-EUR`. Un titre sans cours sur Yahoo garde les cours du fichier.

1. Crée un compte gratuit sur [dash.cloudflare.com](https://dash.cloudflare.com).
2. *Workers & Pages › Create › Create Worker*, donne-lui un nom (par exemple `pp-quotes`), puis *Deploy*.
3. *Edit code*, remplace tout par le contenu de [`relay/worker.js`](relay/worker.js), et mets dans `ALLOWED_ORIGINS` l'adresse de ton app, par exemple `['https://ton-identifiant.github.io']`. *Deploy*.
4. Copie l'adresse du worker (`https://pp-quotes.<ton-sous-domaine>.workers.dev`).
5. Dans l'app : ⚙ › **Cours en direct**, colle l'adresse, puis **Actualiser les cours**. Avec *Actualiser à l'ouverture*, les cours se mettent à jour tout seuls.

Les cours téléchargés restent sur l'appareil et complètent ceux du fichier ; **Oublier les cours téléchargés** les efface.

## Installer sur GitHub Pages

1. Crée un dépôt sur GitHub (par exemple `ppdash`). Avec un compte gratuit, GitHub Pages demande un dépôt **public** : c'est sans risque, il ne contient que du code.
2. Dépose tous les fichiers de ce dossier à la racine du dépôt (bouton *Add file › Upload files*), y compris les dossiers `fonts` et `icons`, `.gitignore` et `.nojekyll`.
3. Dans le dépôt : *Settings › Pages › Build and deployment › Source : Deploy from a branch*, branche `main`, dossier `/ (root)`, puis *Save*.
4. Après une à deux minutes, l'adresse s'affiche : `https://<ton-identifiant>.github.io/ppdash/`.

## Installer sur iPhone

1. Ouvre l'adresse dans **Safari**.
2. Touche *Partager* puis **Sur l'écran d'accueil**, puis *Ajouter*.
3. Ouvre l'app depuis l'icône et choisis ton fichier dans l'app Fichiers (iCloud Drive, Google Drive…).

Sur Android : Chrome › menu › *Installer l'application*.

## Mettre à jour

Remplace les fichiers du dépôt par la nouvelle version. L'app se met à jour à la prochaine ouverture (parfois la suivante).

## Licences

Police IBM Plex Mono : SIL Open Font License (voir `fonts/OFL-LICENSE.txt`). Bibliothèque d3 : licence ISC.
