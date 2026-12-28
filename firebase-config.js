// ===== Stock Lite — Firebase settings =====
// Firebase console → ⚙ Project settings → "Your apps" → Web app → "SDK setup and configuration" → Config
// Wahan  const firebaseConfig = { apiKey: ... };  dikhega.
// Uske  { ... }  wale hisse ko (brackets ke saath) neeche  null  ki jagah paste karein.
// (Firebase Hosting par yeh file null hi rehne dein — app khud settings le leta hai.)

window.LITE_FIREBASE_CONFIG = window.LITE_FIREBASE_CONFIG || {
  apiKey: "AIzaSyA1OwsRbnPZ_iXiQf7f1Ht2CwJ4i0vwIXs",
  authDomain: "ald-stock-lite.firebaseapp.com",
  projectId: "ald-stock-lite",
  storageBucket: "ald-stock-lite.firebasestorage.app",
  messagingSenderId: "1060556792718",
  appId: "1:1060556792718:web:12cb4afbd0d0dd1b9b7adf"
};
