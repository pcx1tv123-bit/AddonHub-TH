# AddonHub TH — Full split edition

## โครงสร้าง
```text
AddonHub-TH-Full/
├── index.html
├── assets/
│   ├── css/style.css
│   ├── js/tailwind.config.js
│   ├── js/app.js
│   └── images/
├── server/
│   ├── auth/README.md
│   └── database/README.md
└── private-storage/credentials/README.md
```

## วิธีเปิด
เปิดโฟลเดอร์นี้ด้วย VS Code Live Server หรือเว็บเซิร์ฟเวอร์ แล้วเข้า `index.html`

## การแยกไฟล์
- HTML: `index.html`
- CSS: `assets/css/style.css`
- Tailwind config: `assets/js/tailwind.config.js`
- JavaScript เดิมทั้งหมด: `assets/js/app.js`
- พื้นที่ Auth/Database และ private credential storage แยกจากไฟล์หน้าเว็บ

## ข้อจำกัดสำคัญจากต้นฉบับ
ต้นฉบับยังใช้ localStorage สำหรับสถานะเว็บไซต์ และไม่มี backend ตรวจสอบรหัสผ่านจริง การแยกไฟล์ครั้งนี้คงพฤติกรรมเดิมไว้ ไม่ได้อ้างว่าเป็นระบบบัญชีออนไลน์ที่ปลอดภัยแล้ว ต้องกำหนดผู้ให้บริการ Auth ก่อนเชื่อมบัญชีจริง

## การแยกหน้าและการรีเฟรช
หน้าเว็บแต่ละส่วนมี URL แยกด้วย hash route:
- `index.html#/explore` — หน้าหลัก/รายการ Addon
- `index.html#/auth` — เข้าสู่ระบบ
- `index.html#/team` — ทีมงาน
- `index.html#/dashboard` — โปรไฟล์
- `index.html#/admin` — แผงควบคุม (ต้องมีสิทธิ์)

เมื่อเปลี่ยนหน้าจะบันทึก URL และประวัติ Browser; เมื่อกด F5 หรือเปิด URL เดิม ระบบจะเปิดหน้าที่อยู่ใน URL แทนการบังคับกลับหน้า Explore
หมายเหตุ: เป็นการแยกหน้าในระดับเส้นทาง URL ภายในแอปหน้าเดียว (ไม่ใช่ HTML แยกไฟล์) เพื่อคงการทำงานเดิมและไม่ทำให้ระบบที่อ้างอิง DOM เดิมเสีย


## ระบบยศบัญชี (ปรับปรุง)
- ผู้เยี่ยมชม: บัญชีที่ยังไม่มีผลงาน Add-on ที่เผยแพร่
- ผู้พัฒนา Add On: บัญชีที่มีผลงาน Add-on เผยแพร่อย่างน้อย 1 รายการ
- Admin: บัญชีผู้ดูแลระบบ (อีเมลแอดมินหลักหรือบัญชีที่กำหนด role/rank เป็น admin)
- ยกเลิก Creator Tier, Rookie, Pro Creator, Legend และแถบความคืบหน้าดาวน์โหลด
- ยศคำนวณจากผลงานจริงใน `state.addons` จึงอัปเดตเมื่อมีการเผยแพร่หรือลบผลงาน


## ระบบรีวิวและประกาศชุมชน (เพิ่ม)
- ผู้รีวิวสามารถลบรีวิวของตนเองได้ และผู้ดูแล/Moderator ยังจัดการรีวิวตามสิทธิ์เดิมได้
- เพิ่มส่วนประกาศและข่าวสารในหน้าชุมชน
- Admin Center เพิ่มแท็บจัดการประกาศ: สร้าง/แก้ไข/ลบ/ซ่อน/เผยแพร่
- ประกาศรองรับหมวดหมู่ รายละเอียด ลิงก์ และภาพประกอบ (ไฟล์ภาพไม่เกิน 3 MB)
- ข้อมูลประกาศบันทึกใน state ของเว็บไซต์ผ่าน writeState เพื่อซิงก์ตามระบบจัดเก็บที่โปรเจกต์ตั้งค่าไว้


## ปรับปรุงรูปภาพประกาศและ Live Preview
- เพิ่มตัวอย่างประกาศแบบเรียลไทม์ในหน้า Admin ก่อนเผยแพร่
- แสดงภาพที่เลือกในกรอบ preview แบบ object-fit: contain เพื่อให้เห็นภาพเต็มโดยไม่บิดสัดส่วน
- ภาพบนหน้าชุมชนใช้กรอบอัตราส่วน 16:6 และ object-fit: cover เพื่อให้การ์ดสม่ำเสมอ
- เมื่อแก้ไขประกาศจะแสดงภาพเดิมทันที และเมื่อเลือกรูปใหม่จะแสดงภาพใหม่ก่อนบันทึก
- เวลาในประกาศและตัวอย่างใช้เขตเวลา Asia/Bangkok (UTC+7); นาฬิกา preview อัปเดตทุกวินาที

## Admin Loading Screen Controls
- Admin CMS เพิ่มการตั้งค่าหน้า Loading: ข้อความ, รูปไอคอน, ระยะเวลาแสดงผล และช่วงพักการเปลี่ยนหน้า
- รองรับอัปโหลดไอคอน (บีบอัดภาพก่อนบันทึก) และรีเซ็ตกลับค่าเริ่มต้น
- Loading overlay ใช้ค่าจาก `state.settings` และบันทึกผ่าน `writeState` ตามระบบจัดเก็บเดิม
- เพิ่ม navigation cooldown ฝั่งเบราว์เซอร์เพื่อกันการกดเปลี่ยนหน้าซ้ำถี่ ๆ
- ข้อจำกัด: กลไกฝั่ง client ไม่ใช่ DDoS protection หรือ server-side rate limiting; ควรตั้งค่า rate limit ที่ hosting/backend และ Firebase Security Rules เพิ่มเติม


## ระบบแจ้งเตือนและติดตามผู้พัฒนา
- การลบประกาศจะลบการแจ้งเตือนที่อ้างอิงประกาศนั้นออกจาก shared state ด้วย
- การซ่อนประกาศจะลบการแจ้งเตือนที่ยังอ้างอิงประกาศที่ถูกซ่อน
- เปิดกระดิ่งแจ้งเตือนแล้วทำเครื่องหมายรายการของบัญชีปัจจุบันว่าอ่านแล้วทันที จึงไม่ต้องกดอ่านทั้งหมด
- กดรายการแจ้งเตือนประกาศเพื่อไปหน้าชุมชน และกดแจ้งเตือนผลงานเพื่อเปิดหน้าผลงาน
- เพิ่มปุ่มติดตาม/เลิกติดตามผู้พัฒนาในหน้าโปรไฟล์ผู้สร้าง
- เมื่อผู้พัฒนาที่ติดตามเผยแพร่ Addon ใหม่ ระบบสร้างการแจ้งเตือนให้ผู้ติดตาม
- การซิงก์ข้ามอุปกรณ์ยังอาศัย Firebase sharedState และ Firebase Rules ที่อนุญาตให้ผู้ใช้ที่เกี่ยวข้องอ่าน/เขียนข้อมูลได้อย่างปลอดภัย

## Build Tailwind CSS สำหรับ Production
**หมายเหตุ:** ตอนนี้ `index.html` ยังใช้ CDN เพื่อไม่ให้หน้าเว็บขาด CSS ก่อนสร้างไฟล์ production สำเร็จ จึงยังเห็นคำเตือน CDN ใน Console จนกว่าจะทำขั้นตอน Build และสลับแท็กตามด้านล่าง
ต้องใช้ Node.js และ npm:
```bash
npm install
npm run build:css
```
คำสั่งนี้จะสร้าง `assets/css/tailwind.generated.css` สำหรับนำไปใช้แทน CDN โดยเปลี่ยนแท็ก Tailwind CDN ใน `index.html` เป็น `<link rel="stylesheet" href="assets/css/tailwind.generated.css">` หลัง Build สำเร็จ

## เปิดทดสอบผ่าน HTTP (ห้ามเปิดด้วย file://)
```bash
npx http-server . -p 8080
```
หรือเปิดโฟลเดอร์ด้วย VS Code Live Server แล้วเข้า `http://127.0.0.1:5500/` ตามพอร์ตที่แสดง

หมายเหตุ: `teamMatch` ในหน้าโปรไฟล์ผู้สร้างถูกแก้ให้ค้นหาสมาชิกทีมจากอีเมลที่กำหนด หรือชื่อที่ตรงกัน หากไม่พบจะไม่แสดงปุ่ม Discord แทนการทำให้หน้าโปรไฟล์หยุดทำงาน


## ฉบับปรับ UI และสิทธิ์ (27 ธ.ค. 2026)
- ปรับเลย์เอาต์เป็นแดชบอร์ดโทนน้ำเงินเข้ม มีแถบเมนูด้านซ้ายตามภาพอ้างอิง และรองรับหน้าจอมือถือ
- เมนู/หน้าสำหรับรีวิวและคะแนนถูกนำออกจากส่วนติดต่อผู้ใช้ (ข้อมูลรีวิวเก่าในฐานข้อมูลไม่ได้ถูกลบทิ้ง)
- การลงงานใหม่และแก้ไขผลงานจำกัดเฉพาะ Admin โดยมีปุ่ม “ลงงานใหม่” ใน Admin > ตรวจสอบ Addon/Mod
- การดาวน์โหลดที่ตั้งค่า `vipRequired` จะจำกัดเฉพาะบัญชี VIP และ Admin ตามเดิม
- หน้าเข้าสู่ระบบเหลือ Google Sign-In ผ่าน Firebase Authentication พร้อมตั้ง Persistence เป็น LOCAL เพื่อจำสถานะเข้าสู่ระบบ
- เปลี่ยนคำเรียกส่วนรายงานเป็น “แจ้งปัญหา”

### ตั้งค่า Google Login ก่อนใช้งานจริง
1. Firebase Console > Authentication > Sign-in method เปิด Google provider
2. Authentication > Settings > Authorized domains เพิ่มโดเมนที่ใช้โฮสต์เว็บ
3. ตรวจสอบ Firebase Web Config ใน `assets/js/firebase-config.js` ให้เป็นโปรเจกต์เดียวกับ Firebase Authentication
4. เปิดเว็บผ่าน HTTPS หรือ localhost (ไม่เปิดด้วย `file://`)

หมายเหตุ: การจำสถานะล็อกอินจะทำงานได้หลัง Google provider และโดเมนได้รับอนุญาตใน Firebase แล้ว การล็อกอินครั้งแรกต้องยืนยันบัญชี Google ตามหน้าต่างของ Google


## ปรับปรุงสิทธิ์ Admin และหน้า Community (27 ธ.ค. 2026)
- นำกล่อง “นักสร้างยอดนิยม” และ “นักสร้างผู้ติดตามมากที่สุด” ออกจากหน้า Community ตามภาพที่ผู้ใช้ระบุ
- ลบฟังก์ชันเรนเดอร์ Leaderboard และจุดเรียกที่ไม่จำเป็นออกจาก JavaScript
- กำหนด Admin ด้วยบัญชี Google ที่มีอีเมลตรงตัว `stu69319011814@lannapoly.ac.th` เท่านั้น
- ไม่ให้ค่า `role=admin` หรือ `rank=admin` ในข้อมูลบัญชีเพียงอย่างเดียวมีสิทธิ์เปิด Admin Center
- Admin Center จะเปิดได้เมื่อผ่าน Google Authentication และอีเมลตรงกับบัญชีที่กำหนด

หมายเหตุ: ต้องเปิด Google provider ใน Firebase Authentication และเพิ่มโดเมนเว็บไซต์ใน Authorized domains ก่อนใช้งานจริง การแก้ไขนี้ยังไม่ใช่การทดสอบ Firebase บนโดเมนที่เผยแพร่จริง


## เชื่อมต่อ Firebase AddonHub TH (ตั้งค่าไว้ในโปรเจกต์แล้ว)
- ไฟล์ `assets/js/firebase-config.js` บรรจุ Web Config ของโปรเจกต์ `addonhub-th` ตามค่าที่ผู้ใช้ให้มา
- โหลด Firebase compat SDK 10.14.1 สำหรับ App, Authentication, Realtime Database และ Storage จาก CDN
- `assets/js/app.js` เริ่มต้น Firebase โดยอัตโนมัติ ตั้ง Auth Persistence เป็น `LOCAL` และคืน session Google ที่เคยเข้าสู่ระบบ
- Google Login ใช้บัญชี Google; บัญชี `stu69319011814@lannapoly.ac.th` ได้สิทธิ์ Admin จากอีเมลที่ยืนยันโดย Firebase Auth
- ภาพหน้าปก/แกลเลอรีจะอัปโหลดไป Firebase Storage (`addonhub_th/addons/...`) แล้วเก็บ URL ใน Realtime Database
- ตามนโยบายล่าสุด เมื่อลบผลงานออกจากหน้าเว็บ จะเก็บไฟล์ใน Storage ไว้ ไม่ลบไฟล์ต้นฉบับ

### สิ่งที่ต้องเปิดใน Firebase Console ก่อนใช้งานจริง
1. Authentication → Sign-in method → เปิด Google provider
2. Authentication → Settings → Authorized domains → เพิ่มโดเมนที่ใช้เผยแพร่เว็บ
3. Realtime Database → สร้างฐานข้อมูลใน region `asia-southeast1`
4. Storage → Get started → สร้าง bucket ให้ตรงกับ `storageBucket` ใน config
5. ตั้ง Realtime Database และ Storage Security Rules ให้เหมาะกับระบบก่อนเปิดใช้งานจริง

**ข้อจำกัดด้านความปลอดภัย:** แอปเวอร์ชันนี้ซิงก์ข้อมูลเว็บไซต์ผ่านโหนดรวม `addonhub_th/sharedState` ซึ่งมีการเขียนข้อมูลร่วมจากผู้ใช้ที่ล็อกอิน จึงยังไม่ควรใช้กฎที่เปิดอ่าน/เขียนสาธารณะ และยังไม่ใช่โครงสร้างที่แยกสิทธิ์ข้อมูลรายผู้ใช้อย่างสมบูรณ์ ควรย้ายการเขียนข้อมูลสำคัญไป Cloud Functions/Backend และตรวจสิทธิ์ Admin ฝั่งเซิร์ฟเวอร์ก่อนเปิดให้ใช้งานวงกว้าง การซ่อนปุ่มหรือเช็กอีเมลใน JavaScript ไม่ใช่การป้องกันการแก้ฐานข้อมูลจากผู้ไม่หวังดี

การเชื่อมต่อจากตัวเว็บจะทำงานได้เมื่อเปิดผ่าน HTTPS หรือ localhost เท่านั้น ไม่รองรับการเปิดไฟล์ด้วย `file://` และการตั้งค่า Firebase Console/Rules ไม่สามารถทำแทนจาก ZIP ได้
