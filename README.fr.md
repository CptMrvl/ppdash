# Tableau de bord pour Portfolio Performance

[English](README.md) · **Français** · [Deutsch](README.de.md)

Application web installable (PWA) qui lit un fichier [Portfolio Performance](https://www.portfolio-performance.info) (binaire ou XML) et affiche performance, composition, risque, état des actifs, paiements et frais, backtest, projection et contrôle d'intégrité. Français, anglais, allemand.

Outil indépendant, non affilié au projet Portfolio Performance.

## Confidentialité

- **Aucune donnée dans ce dépôt.** Le code ne contient aucun portefeuille, montant ou nom de compte. Le `.gitignore` bloque les fichiers `*.portfolio` et `*.xml`.
- **Aucun envoi réseau.** Le fichier est lu dans le navigateur. La politique de sécurité de la page (`connect-src 'none'`) interdit tout appel réseau depuis la page ; police et bibliothèque de graphiques sont incluses dans le dépôt.
- **Mémoire locale uniquement.** Le dernier fichier ouvert est gardé dans le stockage du navigateur de l'appareil (IndexedDB) pour rouvrir l'app directement. Le bouton « Effacer le fichier mémorisé sur cet appareil », sur l'écran d'accueil de l'app, le supprime.
- Le service worker ne met en cache que les fichiers de l'application.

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
