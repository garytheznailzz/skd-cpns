// Konfigurasi Firebase untuk sinkron laptop dan HP. Data SKD disimpan di field "skd", terpisah dari aplikasi lain.
// Nilai ini memang bersifat publik untuk aplikasi web; keamanan data diatur oleh Firestore Rules
// (setiap akun hanya bisa membaca/menulis dokumen users/{uid} miliknya sendiri).
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyCPfuf04gPJ6JF_ogE7LeseojxQqRVW1_w",
  authDomain: "toefl-30-hari.firebaseapp.com",
  projectId: "toefl-30-hari",
  storageBucket: "toefl-30-hari.firebasestorage.app",
  messagingSenderId: "313371669019",
  appId: "1:313371669019:web:ef164aa0a4796767043ebe"
};
