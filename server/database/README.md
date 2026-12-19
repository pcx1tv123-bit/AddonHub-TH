# Firebase Realtime Database

ข้อมูล AddonHub ใช้ Firebase Realtime Database ที่ path `addonhub_th/sharedState` สำหรับ state เดิม ซึ่งรวมข้อมูลบัญชี, โปรไฟล์, Addon, ผู้สร้าง, หมวดหมู่, ยอดดาวน์โหลด, รีวิว, รายการโปรด, การแจ้งเตือน และ log ต่าง ๆ ไว้ด้วยกัน ระบบไม่ใช้ Google Drive เป็นฐานข้อมูล และไม่บังคับใช้ Firebase Storage; รูปที่ระบบเดิมเก็บเป็น data URL จะยังอยู่ในข้อมูล state ตามเดิม

## ตั้งค่า
- กำหนด `databaseURL` ของ Realtime Database ใน `assets/js/firebase-config.js` หรือผ่านหน้า Firebase Setup ของ Admin.
- เปิด Realtime Database ใน Firebase Console.
- ตรวจสอบ path `addonhub_th/sharedState` หลังเปิดเว็บ.

## ข้อควรทราบ — ยังห้ามเปิด Rules แบบ public write
โครงสร้างรุ่นเดิมเก็บข้อมูลหลายชนิดเป็น JSON ก้อนเดียวที่ `addonhub_th/sharedState` และ client เขียนทั้งก้อนเมื่อมีการเปลี่ยนแปลง (`set`). Firebase Rules ไม่สามารถแยกบังคับได้อย่างปลอดภัยว่าแต่ละคนแก้เฉพาะ `users/{uid}/profile` ในขณะที่ยังใช้โครงสร้างก้อนเดียวนี้อยู่

ดังนั้นโค้ดชุดนี้เพิ่ม Google Authentication และการจับคู่บัญชีเดิมแล้ว แต่ **ยังไม่สามารถรับประกันการป้องกันการแก้ข้อมูลของผู้อื่นหรือการปลอม role Admin ด้วย Rules ที่เหมาะสมได้**. อย่าตั้ง `.write: true` หรือเปิดฐานข้อมูลให้ผู้ใช้ทุกคนเขียนได้ และอย่านำขึ้น production ที่มีข้อมูลสำคัญจนกว่าจะย้ายข้อมูลเป็น path แยก (เช่น `profiles/{uid}`, `addons/{addonId}`, `reviews/{reviewId}`) พร้อม Cloud Functions/transaction สำหรับการเผยแพร่และนับดาวน์โหลด และ Rules ตรวจ UID/สิทธิ์ Admin ฝั่ง server.

การย้าย schema ดังกล่าวต้องทำแบบ migration และทดสอบอ่าน/เขียน/เผยแพร่/แก้ไข/ลบ/ดาวน์โหลดครบก่อน เพื่อไม่ให้ผลงานเดิมเสียหาย. ไม่ได้เปิด Firebase Storage ในชุดนี้.
