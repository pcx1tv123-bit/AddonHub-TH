# การตั้งค่า Google Login และ Firebase Storage (AddonHub TH)

การแก้ไขชุดนี้เปลี่ยนเฉพาะระบบเข้าสู่ระบบและการจัดเก็บรูปภาพ

## 1. เปิด Google Login

1. เข้า Firebase Console แล้วเลือกโปรเจกต์ `addonhub-th`
2. ไปที่ **Authentication > Sign-in method**
3. เปิดใช้งานผู้ให้บริการ **Google** และเลือกอีเมล Support
4. ไปที่ **Authentication > Settings > Authorized domains**
5. เพิ่มโดเมนที่ใช้เปิดเว็บจริง เช่นโดเมน GitHub Pages หรือโดเมน Hosting ของคุณ
6. ตรวจสอบว่า `authDomain` ใน `assets/js/firebase-config.js` ตรงกับ Firebase Web App

ระบบใช้ Firebase Authentication `signInWithPopup()` และจำสถานะเข้าสู่ระบบด้วย Firebase Auth Persistence
ไม่มีฟอร์มรหัสผ่าน/สมัครสมาชิก/ลืมรหัสผ่านของเว็บไซต์อีกต่อไป

## 2. Firebase Storage

1. เข้า **Build > Storage** แล้วกดเริ่มต้นใช้งาน (Get started)
2. เลือก Location ให้ตรงกับข้อกำหนดของโปรเจกต์
3. ตรวจสอบ `storageBucket` ใน `assets/js/firebase-config.js`
4. ตั้ง Storage Rules ให้เฉพาะผู้ใช้ที่ผ่าน Firebase Authentication อัปโหลดได้

ตัวอย่าง Rules สำหรับเริ่มทดสอบ (จำกัดขนาดและชนิดไฟล์):
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /addonhub-media/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null
        && request.resource.size < 8 * 1024 * 1024
        && request.resource.contentType.matches('image/.*');
    }
  }
}
```
ก่อนใช้งานจริงควรเพิ่มการตรวจสิทธิ์เจ้าของไฟล์/ผู้ดูแลให้เหมาะกับรูปแบบเว็บ และไม่ควรเปิดสิทธิ์เขียนแบบสาธารณะ

## 3. Firebase Realtime Database

โค้ดเดิมของเว็บไซต์ยังใช้ Realtime Database สำหรับข้อมูล Add-on, ผู้ใช้, รีวิว, รายงาน และการตั้งค่า
ต้องมี `databaseURL` ของ Realtime Database ใน Firebase Web Config ด้วย (สามารถกรอกผ่านหน้า Admin > Firebase Setup ตามระบบเดิม)
อย่าเดา URL ให้คัดลอกจาก Firebase Console > Realtime Database

รูปภาพที่อัปโหลดใหม่จะเก็บเป็นไฟล์ใน Firebase Storage ส่วน Realtime Database/localStorage จะเก็บ URL และข้อมูลประกอบเท่านั้น
ระบบมีขั้นตอนย้ายค่า `data:image/...` เก่าที่พบในข้อมูลส่วนกลางไป Firebase Storage เมื่อมีการบันทึกข้อมูลผ่าน Realtime Database

## 4. ข้อควรตรวจสอบก่อนเปิดใช้งาน

- Firebase Authentication: เปิด Google provider แล้ว
- Authorized domains: เพิ่มโดเมนเว็บแล้ว
- Firebase Storage: เปิดใช้งานแล้วและ Rules อนุญาตผู้ใช้ที่ล็อกอิน
- Realtime Database: ตั้งค่า `databaseURL` และ Rules แล้ว
- ทดสอบเข้าสู่ระบบด้วยบัญชีผู้ใช้ทั่วไปและบัญชี Admin ที่กำหนดไว้ในระบบ
- ชื่อผู้ใช้เดิมจะไม่ถูกเขียนทับด้วยชื่อ Google เมื่อกลับมา Login; หากต้องการเปลี่ยนชื่อให้แก้ที่ตั้งค่าโปรไฟล์

> หมายเหตุ: Firebase Web API Key เป็นค่าระบุโปรเจกต์ ไม่ใช่รหัสผ่าน แต่ความปลอดภัยต้องอาศัย Authentication และ Security Rules ที่ถูกต้อง
