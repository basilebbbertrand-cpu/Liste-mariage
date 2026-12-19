// Configuration Firebase : à remplacer par celle de votre projet
// (Console Firebase > Paramètres du projet > Vos applications > Configuration du SDK).
// Ces valeurs ne sont pas secrètes : la sécurité vient des règles Firestore.
window.FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

// Comptes Google autorisés à gérer la liste (mêmes adresses que dans firestore.rules).
window.LISTE_ADMINS = [
  "basile.bb.bertrand@gmail.com"
];
