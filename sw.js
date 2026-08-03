HC PRODUCTION — VERSION PWA (application installable)
========================================================

CONTENU DU DOSSIER
-------------------
index.html              -> l'application (mêmes fonctionnalités que la version simple)
manifest.webmanifest     -> décrit l'app (nom, icônes, couleurs) pour l'installation
sw.js                    -> service worker : permet le fonctionnement hors-ligne
icons/                   -> icônes de l'app (logo Hippo Consulting), plusieurs tailles

IMPORTANT : POURQUOI IL FAUT L'HÉBERGER
-----------------------------------------
Les fonctionnalités PWA (installation sur l'écran d'accueil, mode hors-ligne)
exigent que les fichiers soient servis via HTTP(S) — pas ouverts directement
en double-cliquant sur index.html (protocole "file://"). Si vous ouvrez le
fichier directement, l'application fonctionne normalement dans le navigateur,
mais sans le bouton "Installer" ni le mode hors-ligne.

COMMENT L'HÉBERGER (au choix, tous gratuits)
-----------------------------------------------
1) GitHub Pages
   - Créez un dépôt GitHub, déposez tout le contenu de ce dossier à la racine.
   - Activez "GitHub Pages" dans les paramètres du dépôt (branche main).
   - L'app sera accessible à une adresse du type
     https://votre-compte.github.io/votre-depot/

2) Netlify (glisser-déposer, le plus simple)
   - Allez sur https://app.netlify.com/drop
   - Glissez le dossier complet dans la zone de dépôt.
   - Une URL https://....netlify.app est générée immédiatement.

3) Vercel, Cloudflare Pages, ou tout hébergement statique
   - Même principe : déposer le contenu du dossier tel quel.

4) Test en local (sur votre ordinateur, avant mise en ligne)
   - Ouvrez un terminal dans ce dossier puis lancez :
       python3 -m http.server 8080
   - Ouvrez http://localhost:8080 dans votre navigateur.

INSTALLATION SUR TÉLÉPHONE / ORDINATEUR (une fois hébergé)
--------------------------------------------------------------
- Android / Chrome / Edge : ouvrez l'URL, menu ⋮ > "Installer l'application"
  (ou une bannière d'installation apparaît automatiquement).
- iPhone / iPad (Safari) : ouvrez l'URL, bouton Partager (carré + flèche)
  > "Sur l'écran d'accueil".
- Ordinateur (Chrome/Edge) : icône d'installation ⊕ dans la barre d'adresse.

METTRE À JOUR L'APPLICATION PLUS TARD
------------------------------------------
Si vous modifiez index.html (nouvelles recettes, nouveau logo, etc.) :
- changez la valeur de CACHE_NAME dans sw.js (ex : 'hc-production-v2'),
  sinon les utilisateurs qui ont déjà installé l'app garderont l'ancienne
  version en cache.

NOTE SUR LES ARCHIVES
------------------------
Les recettes archivées sont stockées dans le navigateur de l'appareil
(localStorage), pas sur le serveur. Chaque appareil/installation a donc
ses propres archives.
