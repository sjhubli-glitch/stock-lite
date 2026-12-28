// ===== Stock Lite — Firebase settings =====
// Firebase console → ⚙ Project settings → "Your apps" → Web app → "SDK setup and configuration" → Config
// Wahan  const firebaseConfig = { apiKey: ... };  dikhega.
// Uske  { ... }  wale hisse ko (brackets ke saath) neeche  null  ki jagah paste karein.
// (Firebase Hosting par yeh file null hi rehne dein — app khud settings le leta hai.)

window.LITE_FIREBASE_CONFIG = window.LITE_FIREBASE_CONFIG || null;
