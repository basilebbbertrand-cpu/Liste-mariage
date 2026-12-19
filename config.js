// Configuration Firebase du projet liste-de-mariage-jb.
// Ces valeurs ne sont pas secrètes : la sécurité vient des règles Firestore (firestore.rules).
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyALfEOe7J_sJm89sFLBOovdhGy6ezLeZAs",
  authDomain: "liste-de-mariage-jb.firebaseapp.com",
  projectId: "liste-de-mariage-jb",
  storageBucket: "liste-de-mariage-jb.firebasestorage.app",
  messagingSenderId: "582708243319",
  appId: "1:582708243319:web:717144194941127cf08f72"
};

// Comptes Google autorisés à gérer la liste (mêmes adresses que dans firestore.rules).
window.LISTE_ADMINS = [
  "basile.bb.bertrand@gmail.com"
];
