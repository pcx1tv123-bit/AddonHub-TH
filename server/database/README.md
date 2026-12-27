# Firebase Realtime Database

โปรเจกต์เชื่อม Firebase `addonhub-th` ผ่าน `assets/js/firebase-config.js` และใช้โหนด `addonhub_th/sharedState` สำหรับซิงก์ข้อมูลร่วม

ข้อควรระวัง: โครงสร้าง sharedState ปัจจุบันเป็นข้อมูลรวม ไม่ควรเปิด `.read`/`.write` เป็นสาธารณะ แม้จะบังคับให้ต้องล็อกอินก็ยังมีความเสี่ยงที่บัญชีผู้ใช้ทั่วไปจะเขียนทับข้อมูลรวมได้ ควรปรับเป็นข้อมูลแยกตามผู้ใช้และใช้ Cloud Functions/Backend สำหรับการกระทำสำคัญก่อน production
