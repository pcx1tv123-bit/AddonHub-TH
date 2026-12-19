# Firebase Authentication — Google only

ระบบหน้าเว็บเปลี่ยนเป็น Firebase Authentication แบบ Google Provider เท่านั้น

## ตั้งค่าก่อนใช้งาน
1. เปิด Firebase Console ของโปรเจกต์ที่ระบุใน `assets/js/firebase-config.js`.
2. ไปที่ Authentication → Sign-in method → เปิด Google provider.
3. ไปที่ Authentication → Settings → Authorized domains แล้วเพิ่มโดเมนจริงที่ใช้เปิดเว็บ (รวมโดเมน hosting และ localhost สำหรับทดสอบ).
4. ตรวจสอบว่า `authDomain` และ `apiKey` ใน `firebase-config.js` เป็นค่าจาก Web App เดียวกัน.
5. เปิดเว็บผ่าน HTTPS หรือ localhost และทดสอบ Popup Login.

## การจับคู่บัญชีเดิม
- ระบบค้นหาบัญชีเดิมด้วยอีเมล Google ที่ยืนยันแล้ว และนำบัญชีเดิมกลับมาใช้ ไม่สร้างรายการใหม่เมื่อพบอีเมลตรงกัน.
- ชื่อ AddonHub เดิมและข้อมูลโปรไฟล์เดิมจะไม่ถูกเขียนทับด้วยชื่อ Gmail.
- บัญชีเดิมที่ใช้อีเมลคนละอันกับ Google จะไม่ถูกรวมให้อัตโนมัติ เพราะเสี่ยงยึดบัญชีผิดคน ต้องทำขั้นตอนยืนยันการเชื่อมบัญชีแยกต่างหาก.
- Admin ยังจำกัดด้วยอีเมล Admin ที่กำหนดใน `assets/js/app.js` แต่ต้องใช้ Firebase Rules/Backend ยืนยันสิทธิ์ด้วย ห้ามเชื่อถือ role จาก client อย่างเดียว.

## ข้อจำกัดด้านความปลอดภัย
Firebase Authentication ยืนยันตัวตนได้ แต่ไม่ได้ทำให้สิทธิ์การเขียนข้อมูลปลอดภัยโดยอัตโนมัติ ดู `../database/README.md` ก่อนเปิดใช้งานจริง.
