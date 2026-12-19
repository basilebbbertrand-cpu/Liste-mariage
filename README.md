# Liste de mariage – Justine & Basile

Site statique (une page `index.html`) avec Firebase pour la base de données et la connexion admin.

## Fichiers
- `index.html` : le site (vue invités + espace admin sur `#admin`)
- `config.js` : configuration Firebase et liste des e-mails admins
- `firestore.rules` : règles de sécurité à coller dans la console Firebase
- `seed.json` : cadeaux de la version bêta, importables depuis l'admin

## Mise en place
1. **Firebase** (console.firebase.google.com) : créer un projet (Google Analytics inutile).
2. **Firestore Database** : Créer une base, en mode production, région `eur3 (europe-west)`.
   Onglet *Règles* : coller le contenu de `firestore.rules`, puis Publier.
3. **Authentication** : Commencer, puis activer le fournisseur **Google**.
4. **Paramètres du projet > Vos applications** : ajouter une application Web (icône `</>`),
   copier l'objet `firebaseConfig` dans `config.js`.
5. **Hébergement GitHub Pages** : dépôt GitHub contenant ces fichiers,
   Settings > Pages > Deploy from a branch > `main` / root.
6. **Authentication > Paramètres > Domaines autorisés** : ajouter `<utilisateur>.github.io`.
7. Ouvrir `https://<utilisateur>.github.io/<dépôt>/#admin`, se connecter avec Google,
   importer les cadeaux de la bêta, remettre les photos, puis renseigner les réglages
   (prénoms, date, Wero, Lydia, e-mail de contact, mot de passe invités).

## Ajouter un admin
Ajouter l'adresse Gmail dans `config.js` (`LISTE_ADMINS`) **et** dans `firestore.rules` (`isAdmin`), puis republier les règles.

## Sécurité
- Le Wero, le Lydia et l'e-mail de contact sont chiffrés (AES-GCM, clé dérivée du mot de passe invités) : illisibles sans le mot de passe.
- Les noms et messages des invités ne sont lisibles que par les admins.
- La liste des cadeaux et les montants des jauges sont techniquement lisibles par quiconque connaît le projet Firebase.
