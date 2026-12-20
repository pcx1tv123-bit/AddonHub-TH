const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXX",
  authDomain: "my-project.firebaseapp.com",
  databaseURL: "https://my-project-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "my-project",
  storageBucket: "my-project.firebasestorage.app",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};

window.firebaseConfig = firebaseConfig;
window.FIREBASE_CONFIG = firebaseConfig;

// สั่ง Initialize Firebase อัตโนมัติ (กรณี index.html โหลด Firebase SDK แบบ compat)
if (typeof firebase !== "undefined" && firebase.apps && firebase.apps.length === 0) {
  firebase.initializeApp(firebaseConfig);
}
