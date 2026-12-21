# Mon historique d’écoute

Tes années d’écoute Spotify en un coup d’œil : une recherche pour retrouver les stats de n’importe quel artiste, album ou titre, tops par année, une année face à une autre, « Ce jour-là » (ce que tu écoutais à la même date les autres années), habitudes, voyages en musique, découvertes, jours marquants, résumé annuel façon « Wrapped » avec une carte à partager en story, playlists, et comparaison entre amis.

**Tout est calculé dans ton navigateur.** Ton historique n’est envoyé nulle part : il reste sur ton appareil.

## L’utiliser

1. Sur [la page Confidentialité de ton compte Spotify](https://www.spotify.com/account/privacy/), demande l’« Historique de streaming étendu ». Spotify l’envoie par mail sous forme de .zip (jusqu’à 30 jours d’attente).
2. Ouvre la page, dépose le .zip tel quel.
3. Sur téléphone, installe-la sur ton écran d’accueil (la carte « Installer l’appli » de la page explique comment) : elle s’ouvre alors comme une appli, même sans connexion. Sur iPhone, fais-le avant d’importer : l’appli installée garde ses données à part de Safari.

## Comparer entre amis

Onglet « Groupe » : chacun exporte son profil (un petit fichier de totaux, sans le détail des écoutes) et l’envoie aux autres, qui l’ajoutent à leur groupe. La page compare vos goûts, vos artistes communs, qui a découvert quoi en premier, et comment tout cela évolue d’une année à l’autre.

## Connexion à Spotify (facultative)

Dans « Compte et réglages » (le rond en haut à droite, qui prend ensuite ta photo de profil), la page peut se connecter à ton compte Spotify pour créer tes playlists directement avec leur pochette, afficher pochettes et photos d’artistes, lancer la lecture et comparer tes titres likés à ton écoute.

Spotify limite chaque « appli développeur » à 5 comptes, et son propriétaire doit avoir Premium. Pour être ajouté, envoie l’adresse mail de ton compte Spotify à la personne qui t’a partagé la page. Sans connexion, tout le reste fonctionne.

## Fichiers

Une seule page (`index.html`) sans serveur ni installation, plus de quoi l’installer comme une appli : `manifest.webmanifest`, `sw.js` (fonctionnement hors ligne) et les icônes. `jszip-3.10.1.min.js` lit les .zip : c’est [JSZip](https://stuk.github.io/jszip/) (licence MIT), servi avec la page plutôt que par un site tiers.
