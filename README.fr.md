# Ballast

Un outil de pilotage et de rééquilibrage pour les fichiers [Portfolio Performance](https://www.portfolio-performance.info).

[English](README.md) · **Français** · [Deutsch](README.de.md)

Application web installable (PWA) qui lit un fichier [Portfolio Performance](https://www.portfolio-performance.info) (binaire ou XML) et aide à piloter une allocation : écarts à la cible avec fourchettes de tolérance, plan de versements, enveloppe et titre du prochain versement, coût des frais sur ton horizon, impôt à la sortie par enveloppe, backtest actuelle, cible et référence, projection nette d'impôts. Performance, risque et contrôle d'intégrité sont toujours là. Français, anglais, allemand.

Outil indépendant, non affilié au projet Portfolio Performance.

## Confidentialité

- **Aucune donnée dans ce dépôt.** Le code ne contient aucun portefeuille, montant ou nom de compte. Le `.gitignore` bloque les fichiers `*.portfolio` et `*.xml`.
- **Ton fichier ne quitte pas l'appareil.** Il est lu dans le navigateur. La politique de sécurité de la page (`connect-src 'self'`) n'autorise d'appel réseau que vers son propre site ; c'est là que l'app lit les cours en direct (voir plus bas) ; seule l'option crypto interroge CoinGecko ; police et bibliothèque de graphiques sont incluses dans le dépôt.
- **Mémoire locale uniquement.** Le dernier fichier ouvert est gardé dans le stockage du navigateur de l'appareil (IndexedDB) pour rouvrir l'app directement. Le bouton « Effacer le fichier mémorisé sur cet appareil », sur l'écran d'accueil de l'app, le supprime.
- Le service worker ne met en cache que les fichiers de l'application.

## Cours en direct

L'app calcule avec les cours enregistrés dans ton fichier, puis les met à jour d'elle-même, sans aucun réglage :

- **Fichier de cours commun.** Un robot de ce dépôt (GitHub Actions, gratuit) récupère sur Yahoo Finance, quatre fois par jour en semaine, les cours d'environ 230 titres courants listés dans [`data/universe.txt`](data/universe.txt) : ETF populaires à Paris, Francfort, Amsterdam, Londres, Milan et aux États-Unis, grandes actions européennes et américaines. Il les publie en clair dans `data/public-quotes.json`. L'app télécharge le fichier entier sur son propre site et garde ce qui te concerne : **rien n'est envoyé**, et le fichier ne dit rien de qui détient quoi. Pour ajouter un titre, ouvre une *issue* ou une *pull request* sur `data/universe.txt`.
- **Crypto en direct (option).** Dans ⚙ › *Cours en direct*, coche *Crypto en direct (CoinGecko)* : l'app demande alors à CoinGecko le cours de tes cryptos, en envoyant seulement leurs identifiants (par exemple `bitcoin`).
- **Titres rares (option, pour ta propre copie du dépôt).** Pour les titres absents du fichier commun, l'app affiche la liste de leurs symboles Yahoo (*Titres absents du fichier commun*). Colle-la dans un secret nommé **`PP_SYMBOLS`** (*Settings › Secrets and variables › Actions › New repository secret*) : le robot publie alors leurs cours toutes les heures, **chiffrés** avec une clé tirée de cette liste, dans `data/quotes.enc`. La liste reste secrète et les journaux du robot n'affichent qu'un nombre.

Un garde-fou écarte tout cours téléchargé qui s'écarte de plus de 40 % du dernier cours du fichier (mauvais titre ou mauvaise unité) : le titre garde alors les cours du fichier.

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
