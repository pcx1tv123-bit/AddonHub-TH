const firebaseConfig = {
  apiKey: "AIzaSyDZaZpz-Ns6xQlydoTTMi0rUHcYPDsGLj0",
  authDomain: "addonhub-th.firebaseapp.com",
  projectId: "addonhub-th",
  storageBucket: "addonhub-th.firebasestorage.app",
  messagingSenderId: "646367528929",
  appId: "1:646367528929:web:e540ba265069743e1334a0",
  measurementId: "G-L0R9WGELES"
};

window.firebaseConfig = firebaseConfig;
window.FIREBASE_CONFIG = firebaseConfig;

// สั่ง Initialize Firebase อัตโนมัติ (กรณี index.html โหลด Firebase SDK แบบ compat)
if (typeof firebase !== "undefined" && firebase.apps && firebase.apps.length === 0) {
  firebase.initializeApp(firebaseConfig);
}
