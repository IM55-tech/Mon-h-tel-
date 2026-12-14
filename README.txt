====================================================
MON HOTEL — Application de Gestion Hôtelière (installable)
====================================================

CONTENU DE L'ARCHIVE :
- index.html     : page de l'application
- style.css      : tout le CSS (design)
- app.js         : toute la logique (+ sauvegarde locale)
- manifest.json  : fiche d'installation (nom, couleurs, icônes)
- sw.js          : service worker (fonctionnement hors-ligne)
- logo.svg       : logo vectoriel
-          : icônes de l'application (192, 512, maskable, iPhone)

UTILISATION SIMPLE (ordinateur) :
Extrayez le dossier puis double-cliquez sur index.html. Les données sont sauvegardées dans le navigateur.
(L'installation n'est pas possible en ouvrant le fichier directement.)

INSTALLER SUR LE TÉLÉPHONE :
L'installation exige que le dossier soit hébergé en HTTPS (ou ouvert via localhost).
1. Mettez tout le contenu du dossier en ligne (GitHub Pages, Netlify, Vercel, Cloudflare Pages...) :
   gardez tous les fichiers ensemble, à la racine du site.
2. Ouvrez l'adresse du site sur le téléphone.
3. Android (Chrome) : bouton « Installer l'application » dans Paramètres, ou menu ⋮ > Installer l'application.
   iPhone (Safari) : Partager > Sur l'écran d'accueil.
L'application s'ouvre ensuite en plein écran, comme une appli, et marche hors-ligne après la première visite.

ONGLET PARAMÈTRES :
- Code PIN (4 chiffres) : activer/désactiver, modifier, verrouiller maintenant.
- Nombre total de logements de l'hôtel.
- Définir un logement : nom + identifiant automatique (modifiable à la main), type et tarifs.
- Installer sur le téléphone (avec bouton « Vérifier l’installation » qui indique quel fichier manque).
- Réinitialisation : efface toutes les données (logements, locations, signalements, historique, PIN).
