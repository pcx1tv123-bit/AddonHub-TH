# Private credential storage

ไม่จัดเก็บรหัสผ่านในเว็บหรือ localStorage อีกต่อไป การยืนยันตัวตนทำผ่าน Firebase Authentication (Google Provider) โดยตรง

ห้ามเพิ่ม private keys, service-account JSON หรือรหัสลับ Firebase Admin ลงในโฟลเดอร์ `assets/` หรือไฟล์ที่ส่งไปยัง browser. หากเพิ่ม Cloud Functions ในอนาคต ให้เก็บ secret ด้วย Firebase Functions Secret Manager.
