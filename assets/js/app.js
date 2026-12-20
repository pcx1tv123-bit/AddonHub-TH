const STORAGE_KEY = 'addonhub_th_v7_team_discord_state';
        const ADMIN_EMAIL = 'stu69319011814@lannapoly.ac.th';
        const STAR_LABELS = { 1: '1 ดาว - ต้องปรับปรุง', 2: '2 ดาว - พอใช้', 3: '3 ดาว - ปานกลาง', 4: '4 ดาว - ดีมาก', 5: '5 ดาว - ยอดเยี่ยม!' };

        const ROLE_RANKS = {
            admin:    { label: 'Admin', th: 'ผู้ดูแลระบบ', icon: '👑', cls: 'bg-amber-400/20 text-amber-300 border-amber-400/45' },
            mod:      { label: 'Moderator', th: 'ทีมงานตรวจสอบ', icon: '🛡', cls: 'bg-purple-500/20 text-purple-300 border-purple-400/45' },
            verified: { label: 'Verified', th: 'นักสร้างยืนยันตัวตน', icon: '✔', cls: 'bg-sky-500/20 text-sky-300 border-sky-400/45' },
            member:   { label: 'Member', th: 'สมาชิกทั่วไป', icon: '', cls: 'bg-indigo-500/15 text-slate-300 border-indigo-400/25' }
        };

        const TEAM_BADGE_STYLES = {
            admin:    { label: '👑 Admin', cls: 'bg-amber-400/20 text-amber-300 border-amber-400/45', avatarCls: 'from-amber-400/30 to-indigo-600/40 text-amber-300 border-amber-400/50' },
            mod:      { label: '🛡 Moderator', cls: 'bg-purple-500/20 text-purple-300 border-purple-400/45', avatarCls: 'from-purple-500/30 to-indigo-600/40 text-purple-300 border-purple-400/50' },
            verified: { label: '✔ Verified', cls: 'bg-sky-500/20 text-sky-300 border-sky-400/45', avatarCls: 'from-sky-500/30 to-indigo-600/40 text-sky-300 border-sky-400/50' },
            member:   { label: '✨ Team', cls: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40', avatarCls: 'from-emerald-500/30 to-indigo-600/40 text-emerald-300 border-emerald-400/50' }
        };

        const DEFAULT_TEAM_MEMBERS = [
            {
                id: 't1',
                name: 'Admin Lannapoly',
                role: 'ผู้ดูแลระบบ',
                badge: 'admin',
                bio: 'ดูแลระบบเว็บไซต์ เซิร์ฟเวอร์ การจัดการยศ และพัฒนาฟีเจอร์ใหม่ๆ ให้ AddonHub TH',
                discord: '@admin_addonhub'
            },
            {
                id: 't2',
                name: 'JavaForgeDev',
                role: 'หัวหน้าทีมตรวจสอบ',
                badge: 'mod',
                bio: 'ตรวจสอบความปลอดภัยของไฟล์ Mod Java และดูแลความเรียบร้อยของรีวิวและรายงานปัญหา',
                discord: '@javaforge_th'
            }
        ];

        const DEFAULT_STATE = {
            currentUser: null,
            settings: {
                siteTitle: 'AddonHub TH',
                siteSubtitle: 'ศูนย์รวม Picular, Mod Java & Addon',
                announcement: 'ยินดีต้อนรับสู่ AddonHub TH — ศูนย์รวม Addon, Picular!',
                logoDataUrl: '',
                loadingText: 'กำลังเตรียม AddonHub TH...',
                loadingIconDataUrl: '',
                loadingDurationMs: 1200,
                navigationCooldownMs: 900,
                heroBgDataUrl: '',
                heroCornerLabel: 'ADDONHUB\ndesign2026 ↘',
                heroGreeting: 'Hello,\nwelcome to enjoy our addons.',
                heroYear: '2026',
                heroHeadline: 'AddonHub TH แหล่งรวมมอด',
                heroDescription: 'ศูนย์รวม Addon, Picular คุณภาพสำหรับผู้เล่นและนักสร้างไทย เผยแพร่ได้ทันที พร้อมระบบยศ รีวิว ดาวน์โหลด และแจ้งปัญหาแบบครบวงจร',
                heroTagline: 'สร้างสรรค์ · แบ่งปัน · ดาวน์โหลดได้อย่างมั่นใจ',
                heroCopyright: 'Copyright 2026 © AddonHub TH',
                discordServerName: 'AddonHub TH Community',
                discordInviteUrl: 'https://discord.gg/addonhubth',
                discordContactTag: '@AddonHubTH',
                discordInviteDesc: 'เข้าร่วมเซิร์ฟเวอร์ Discord ของเราเพื่อพูดคุยแลกเปลี่ยนความรู้ แจ้งปัญหา/บั๊ก ติดตามอัปเดต Addon และ Mod Java ใหม่ก่อนใคร หรือติดต่อทีมงานเพื่อขอรับยศนักสร้างยืนยันตัวตน (Verified Creator)',
                teamMembers: DEFAULT_TEAM_MEMBERS,
                subCategories: ['Addon (ทั่วไป)', 'Picular (พิกูล่า)', 'Mod Java', 'เว็บ (Website)', 'Skin (สกิน)', 'Map / โลก', 'Texture / Shader', 'แอป / เครื่องมือ'],
                versions: ['ทุกเวอร์ชัน', 'Addon', 'Picular', 'Mod', 'เว็บ']
            },
            users: [
                { email: ADMIN_EMAIL, name: 'Admin Lannapoly', role: 'admin', rank: 'admin', provider: 'google', joinedAt: '2026-12-01', loginCount: 12, banned: false, favorites: ['a1'] },
                { email: 'picular@example.com', name: 'PicularMakerTH', role: 'user', rank: 'verified', provider: 'email', joinedAt: '2026-12-05', loginCount: 8, banned: false, favorites: ['a2'] },
                { email: 'java@example.com', name: 'JavaForgeDev', role: 'user', rank: 'mod', provider: 'email', joinedAt: '2026-12-09', loginCount: 5, banned: false, favorites: [] }
            ],
            addons: [
                {
                    id: 'a1',
                    title: 'Picular Survival Pack TH',
                    category: 'Picular (พิกูล่า)',
                    version: 'Picular',
                    downloadUrl: 'https://drive.google.com',
                    tags: ['#เอาชีวิตรอด', '#แปลไทย', '#แนะนำ'],
                    changelog: 'v1.2 - เพิ่มไอเทมอาหารไทยและปรับสมดุลมอนสเตอร์\nv1.0 - เปิดตัวครั้งแรก',
                    description: 'แพ็ก Picular รวมไอเทมและระบบเอาชีวิตรอดภาษาไทย พร้อมวิธีติดตั้งครบถ้วน\n1. ดาวน์โหลดไฟล์จากลิงก์ Google Drive\n2. นำเข้าเกมและเปิดใช้งานทั้ง Resource & Behavior',
                    coverImage: '',
                    gallery: [],
                    authorEmail: 'picular@example.com',
                    authorName: 'PicularMakerTH',
                    downloads: 1240,
                    isAdminPick: true,
                    createdAt: '2026-12-10 14:20',
                    reviews: [
                        { userEmail: 'java@example.com', userName: 'JavaForgeDev', stars: 5, comment: 'เล่นสนุกมากครับ แปลไทยละเอียดดี', createdAt: '2026-12-12 09:15' }
                    ]
                },
                {
                    id: 'a2',
                    title: 'Better Java HUD & Minimap',
                    category: 'Mod Java',
                    version: 'Mod',
                    downloadUrl: 'https://drive.google.com',
                    tags: ['#Java', '#Minimap', '#ไม่กินสเปก'],
                    changelog: 'v2.0 - รองรับแสดงพิกัดและ Waypoint ภาษาไทย',
                    description: 'มอดแสดงแผนที่เล็กและข้อมูลไอเทมแบบลื่นๆ สำหรับฝั่ง Java Edition',
                    coverImage: '',
                    gallery: [],
                    authorEmail: 'java@example.com',
                    authorName: 'JavaForgeDev',
                    downloads: 890,
                    isAdminPick: true,
                    createdAt: '2026-12-11 10:00',
                    reviews: [
                        { userEmail: 'picular@example.com', userName: 'PicularMakerTH', stars: 4, comment: 'ใช้งานได้ดี ไม่กินสเปก', createdAt: '2026-12-13 18:30' }
                    ]
                },
                {
                    id: 'a3',
                    title: 'Cozy Furniture TH (เฟอร์นิเจอร์แต่งบ้าน)',
                    category: 'Addon (ทั่วไป)',
                    version: 'Addon',
                    downloadUrl: 'https://drive.google.com',
                    tags: ['#แต่งบ้าน', '#เฟอร์นิเจอร์', '#มือถือ'],
                    changelog: 'v1.0 - เพิ่มเฟอร์นิเจอร์ไม้สไตล์มินิมอล 40 ชิ้น',
                    description: 'เฟอร์นิเจอร์ไม้สไตล์มินิมอลมากกว่า 40 ชิ้น สำหรับแต่งบ้านใน Minecraft',
                    coverImage: '',
                    gallery: [],
                    authorEmail: 'picular@example.com',
                    authorName: 'PicularMakerTH',
                    downloads: 540,
                    isAdminPick: false,
                    createdAt: '2026-12-14 16:40',
                    reviews: []
                },
                {
                    id: 'a4',
                    title: 'AddonHub Web Tools (เครื่องมือสร้างโค้ดออนไลน์)',
                    category: 'เว็บ (Website)',
                    version: 'เว็บ',
                    downloadUrl: 'https://example.com',
                    tags: ['#เว็บ', '#เครื่องมือออนไลน์', '#ฟรี'],
                    changelog: 'v1.0 - เปิดตัวเว็บเครื่องมือสำหรับสร้างและแปลงไฟล์ Addon ผ่านเบราว์เซอร์',
                    description: 'เว็บไซต์รวมเครื่องมือช่วยนักสร้าง เช่น แปลงไฟล์สี, สร้างไฟล์ manifest.json และเช็กโค้ดออนไลน์ ใช้งานได้ทันทีไม่ต้องติดตั้งโปรแกรม',
                    coverImage: '',
                    gallery: [],
                    authorEmail: ADMIN_EMAIL,
                    authorName: 'Admin Lannapoly',
                    downloads: 420,
                    isAdminPick: true,
                    createdAt: '2026-12-18 09:00',
                    reviews: [
                        { userEmail: 'picular@example.com', userName: 'PicularMakerTH', stars: 5, comment: 'สะดวกมากครับ เปิดในมือถือแล้วใช้ได้เลย', createdAt: '2026-12-18 09:15' }
                    ]
                }
            ],
            reports: [
                {
                    id: 'r1',
                    addonId: 'a3',
                    addonTitle: 'Cozy Furniture TH (เฟอร์นิเจอร์แต่งบ้าน)',
                    authorEmail: 'picular@example.com',
                    reporterEmail: 'java@example.com',
                    type: 'violation',
                    message: 'ตัวอย่างรายงาน: ลิงก์ดาวน์โหลดเข้าไม่ได้ชั่วคราว รบกวนแอดมินช่วยตรวจสอบครับ',
                    evidenceImages: [],
                    status: 'รอดำเนินการ',
                    adminNote: '',
                    createdAt: '2026-12-16 17:45'
                }
            ],
            notifications: [
                { id: 'n1', userEmail: 'picular@example.com', message: 'JavaForgeDev ได้รีวิว 5 ดาวให้กับผลงาน "Picular Survival Pack TH"', read: false, createdAt: '2026-12-12 09:15' }
            ],
            loginLogs: [
                { id: 'll1', time: '2026-12-18 09:30', email: ADMIN_EMAIL, name: 'Admin Lannapoly', provider: 'google', rank: 'admin', status: 'สำเร็จ' },
                { id: 'll2', time: '2026-12-18 08:45', email: 'picular@example.com', name: 'PicularMakerTH', provider: 'email', rank: 'verified', status: 'สำเร็จ' },
                { id: 'll3', time: '2026-12-17 21:10', email: 'java@example.com', name: 'JavaForgeDev', provider: 'email', rank: 'mod', status: 'สำเร็จ' }
            ],
            logs: [
                { id: 'l1', time: '2026-12-18 09:42', actor: 'system', action: 'อัปเดตระบบเป็น AddonHub TH Full Edition (เพิ่มโซนแนะนำทีมงาน + ช่องทางติดต่อ Discord + Login Logs + CMS)' }
            ]
        };

        // ----- XSS Protection -----
        function escapeHTML(str) {
            if (str === null || str === undefined) return '';
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        // ----- State & Persistence -----
        function readState() {
            try {
                const raw = localStorage.getItem(STORAGE_KEY);
                if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
                const parsed = JSON.parse(raw);
                parsed.settings = Object.assign({}, DEFAULT_STATE.settings, parsed.settings || {});
                parsed.settings.loadingDurationMs = Math.min(5000, Math.max(500, Number(parsed.settings.loadingDurationMs) || DEFAULT_STATE.settings.loadingDurationMs));
                parsed.settings.navigationCooldownMs = Math.min(5000, Math.max(0, Number(parsed.settings.navigationCooldownMs) || 0));
                if (!Array.isArray(parsed.settings.teamMembers) || parsed.settings.teamMembers.length === 0) {
                    parsed.settings.teamMembers = JSON.parse(JSON.stringify(DEFAULT_TEAM_MEMBERS));
                }
                if (!Array.isArray(parsed.notifications)) parsed.notifications = [];
                if (!Array.isArray(parsed.loginLogs)) parsed.loginLogs = JSON.parse(JSON.stringify(DEFAULT_STATE.loginLogs));
                if (!Array.isArray(parsed.users)) parsed.users = DEFAULT_STATE.users;
                parsed.users.forEach(u => {
                    if (!u.rank) u.rank = u.email === ADMIN_EMAIL ? 'admin' : 'member';
                });
                return parsed;
            } catch (e) {
                return JSON.parse(JSON.stringify(DEFAULT_STATE));
            }
        }
        // Firebase Realtime Database sync. currentUser is kept locally per browser and is never shared.
        let addonHubDb = null;
        let addonHubAuth = null;
        let addonHubStorage = null;
        let firebaseWriteTimer = null;
        let googleAuthReady = false;
        let authStateResolved = false;
        let applyingFirebaseState = false;
        function initAddonHubFirebase() {
            try {
                const savedConfig = localStorage.getItem('addonhub_firebase_web_config');
                if (savedConfig) {
                    const parsedConfig = JSON.parse(savedConfig);
                    if (parsedConfig && typeof parsedConfig === 'object') window.ADDONHUB_FIREBASE_CONFIG = parsedConfig;
                }
                const cfg = window.ADDONHUB_FIREBASE_CONFIG;
                if (!cfg || !cfg.apiKey || String(cfg.projectId || '').includes('YOUR_') || !window.firebase?.initializeApp) return false;
                if (!firebase.apps.length) firebase.initializeApp(cfg);
                try { addonHubDb = firebase.database(); } catch (dbErr) {
                    addonHubDb = null;
                    console.warn('Firebase Realtime Database is not configured; Google Auth and Storage remain available.', dbErr);
                }
                addonHubStorage = firebase.storage();
                addonHubAuth = firebase.auth();
                googleAuthReady = true;
                addonHubAuth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(console.warn);
                addonHubAuth.onAuthStateChanged(async (fbUser) => {
                    authStateResolved = true;
                    if (!fbUser) {
                        if (state.currentUser?.provider === 'google') {
                            state.currentUser = null;
                            writeState(state);
                            applyBranding();
                        }
                        return;
                    }
                    const email = String(fbUser.email || '').toLowerCase();
                    if (!email || !fbUser.emailVerified) {
                        await addonHubAuth.signOut();
                        showToast('บัญชี Google นี้ยังไม่ยืนยันอีเมล', 'warning');
                        return;
                    }
                    let user = state.users.find(x => String(x.email || '').toLowerCase() === email);
                    if (!user) {
                        user = {
                            email,
                            name: fbUser.displayName || email.split('@')[0],
                            role: email === ADMIN_EMAIL ? 'admin' : 'user',
                            rank: email === ADMIN_EMAIL ? 'admin' : 'member',
                            provider: 'google',
                            joinedAt: nowStr().slice(0, 10),
                            loginCount: 0, banned: false, favorites: []
                        };
                        state.users.push(user);
                    } else {
                        user.provider = 'google';
                        user.role = email === ADMIN_EMAIL ? 'admin' : 'user';
                        if (email === ADMIN_EMAIL) user.rank = 'admin';
                        // รักษาชื่อเดิมที่ผู้ใช้ตั้งไว้ ไม่เขียนทับด้วยชื่อ Google
                    }
                    if (state.currentUser?.email !== email) completeLogin(user);
                    else {
                        state.currentUser = user;
                        applyBranding();
                    }
                    writeState(state);
                });
                return true;
            } catch (err) {
                console.warn('Firebase initialization unavailable:', err);
                return false;
            }
        }
        function serializableSharedState(source) {
            const copy = JSON.parse(JSON.stringify(source));
            delete copy.currentUser;
            return copy;
        }
        function stripInlineImages(value) {
            if (Array.isArray(value)) return value.map(stripInlineImages);
            if (value && typeof value === 'object') {
                const out = {};
                Object.keys(value).forEach(key => { out[key] = stripInlineImages(value[key]); });
                return out;
            }
            return typeof value === 'string' && value.startsWith('data:image/') ? '' : value;
        }
        async function migrateMediaTree(value, path = 'site') {
            if (Array.isArray(value)) {
                const result = [];
                for (let i = 0; i < value.length; i++) result.push(await migrateMediaTree(value[i], `${path}/${i}`));
                return result;
            }
            if (value && typeof value === 'object') {
                const result = {};
                for (const [key, child] of Object.entries(value)) result[key] = await migrateMediaTree(child, `${path}/${key}`);
                return result;
            }
            if (typeof value === 'string' && value.startsWith('data:image/')) {
                const safePath = path.replace(/[^a-zA-Z0-9/_-]/g, '_').slice(0, 180);
                return await uploadImageDataUrl(value, 'migrated', safePath);
            }
            return value;
        }
        function queueFirebaseStateWrite(source) {
            if (!addonHubDb || applyingFirebaseState) return;
            clearTimeout(firebaseWriteTimer);
            const payload = serializableSharedState(source);
            firebaseWriteTimer = setTimeout(async () => {
                try {
                    const mediaSafePayload = await migrateMediaTree(payload);
                    await addonHubDb.ref('addonhub_th/sharedState').set(mediaSafePayload);
                    // Keep browser storage metadata-only; image binaries live in Firebase Storage.
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(stripInlineImages(mediaSafePayload)));
                } catch (err) {
                    console.error('Firebase save failed:', err);
                    showToast('บันทึกข้อมูลหรืออัปโหลดรูปไป Firebase ไม่สำเร็จ กรุณาตรวจสอบ Storage Rules', 'warning');
                }
            }, 250);
        }
        function loadFirebaseState() {
            if (!addonHubDb) return;
            const ref = addonHubDb.ref('addonhub_th/sharedState');
            ref.on('value', snapshot => {
                const remote = snapshot.val();
                if (!remote || typeof remote !== 'object') {
                    queueFirebaseStateWrite(state);
                    return;
                }
                const beforeIds = new Set((state.notifications || []).map(n => n.id));
                const localUser = state.currentUser;
                applyingFirebaseState = true;
                Object.assign(state, remote, { currentUser: localUser });
                state.notifications = Array.isArray(state.notifications) ? state.notifications : [];
                state.announcements = Array.isArray(state.announcements) ? state.announcements : [];
                localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
                applyingFirebaseState = false;
                if (localUser) {
                    const fresh = state.notifications.filter(n => n.userEmail === localUser.email.toLowerCase() && !beforeIds.has(n.id) && !n.read);
                    if (fresh.length) {
                        fresh.forEach(n => showToast(n.message, 'info'));
                        applyBranding();
                        renderNotifications();
                    }
                }
                if (typeof applyBranding === 'function') applyBranding();
                if (typeof renderCommunityAnnouncements === 'function') renderCommunityAnnouncements();
                if (typeof renderAdminAnnouncements === 'function') renderAdminAnnouncements();
            }, err => console.error('Firebase realtime listener failed:', err));
        }
        function writeState(s) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(stripInlineImages(serializableSharedState(s))));
                queueFirebaseStateWrite(s);
                return true;
            } catch (e) {
                showToast('พื้นที่จัดเก็บเต็ม กรุณาลดขนาดหรือจำนวนรูปภาพ', 'warning');
                return false;
            }
        }

        let state = readState();
        let activeMainCat = 'all';
        let activeSubCat = 'all';
        let activeAdminLogTab = 'audit';
        let selectedReviewStars = 0;
        let tempCoverData = '';
        let tempGalleryData = [];
        let tempReportImages = [];
        const RECENT_KEY = 'addonhub_th_recently_viewed';
        const THEME_KEY = 'addonhub_th_theme_mode';
        const REMEMBERED_EMAIL_KEY = 'addonhub_th_remembered_email';

        // ----- Theme Toggle (Dark / Light Mode) -----
        function applySavedTheme() {
            const mode = localStorage.getItem(THEME_KEY) || 'dark';
            document.documentElement.classList.toggle('light-theme', mode === 'light');
            const icon = document.getElementById('theme-icon');
            if (icon) icon.setAttribute('data-lucide', mode === 'light' ? 'moon' : 'sun');
            refreshIcons();
        }


        // ----- FAQ Accordion Toggle -----
        function toggleFaq(idx) {
            const body = document.getElementById(`faq-body-${idx}`);
            const icon = document.getElementById(`faq-icon-${idx}`);
            if (!body) return;
            const hidden = body.classList.toggle('hidden');
            if (icon) icon.style.transform = hidden ? 'rotate(-90deg)' : 'rotate(0deg)';
        }

        // ----- YouTube Embed Helper -----
        function getYouTubeEmbedUrl(url) {
            if (!url) return '';
            try {
                const u = new URL(url);
                let vid = '';
                if (u.hostname.includes('youtu.be')) vid = u.pathname.slice(1);
                else if (u.searchParams.get('v')) vid = u.searchParams.get('v');
                else if (u.pathname.includes('/embed/')) vid = u.pathname.split('/embed/')[1].split('/')[0];
                return vid ? `https://www.youtube.com/embed/${encodeURIComponent(vid)}` : '';
            } catch (e) {
                return '';
            }
        }

        // ----- Recently Viewed Helpers -----
        function getRecentlyViewed() {
            try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); } catch (e) { return []; }
        }
        function addRecentlyViewed(id) {
            let list = getRecentlyViewed().filter(x => x !== id);
            list.unshift(id);
            if (list.length > 4) list = list.slice(0, 4);
            localStorage.setItem(RECENT_KEY, JSON.stringify(list));
            renderRecentlyViewed();
        }
        function clearRecentlyViewed() {
            localStorage.removeItem(RECENT_KEY);
            renderRecentlyViewed();
            showToast('ล้างประวัติการดูล่าสุดแล้ว', 'info');
        }
        function renderRecentlyViewed() {
            const container = document.getElementById('recently-viewed-grid');
            if (!container) return;
            const ids = getRecentlyViewed();
            const items = ids.map(id => state.addons.find(a => a.id === id)).filter(Boolean);
            container.innerHTML = items.length === 0
                ? `<div class="col-span-full text-xs text-slate-400 text-center py-6">ยังไม่มีประวัติการดูผลงาน ลองกดดู Addon หรือ Mod ด้านบนได้เลย</div>`
                : items.map(a => `
                    <div onclick="openDetailModal('${escapeHTML(a.id)}')" class="flex items-center gap-3 bg-[#0b0c18]/75 border border-indigo-500/20 hover:border-sky-400/50 rounded-xl p-2.5 cursor-pointer transition">
                        <img src="${escapeHTML(a.coverImage || placeholderCover(a.category))}" class="w-16 h-12 rounded-lg object-cover shrink-0">
                        <div class="min-w-0 flex-1">
                            <div class="text-xs font-bold text-white truncate">${escapeHTML(a.title)}</div>
                            <div class="text-[10px] text-indigo-200/70 truncate">${escapeHTML(a.category)} • ★ ${getAvgRating(a).toFixed(1)}</div>
                        </div>
                    </div>`).join('');
        }

        // ----- Top Creators Leaderboard -----
        function renderTopCreators() {
            const el = document.getElementById('top-creators-list');
            if (!el) return;
            const ranked = state.users
                .map(u => {
                    const stats = getUserStats(u.email);
                    return { ...u, ...stats };
                })
                .filter(u => u.addonCount > 0 || u.totalDL > 0)
                .sort((a, b) => b.totalDL - a.totalDL)
                .slice(0, 3);
            const medals = ['🥇', '🥈', '🥉'];
            el.innerHTML = ranked.length === 0
                ? `<div class="text-xs text-slate-400 text-center py-6">ยังไม่มีข้อมูลนักสร้าง</div>`
                : ranked.map((u, idx) => `
                    <div onclick="openCreatorProfile('${escapeHTML(u.email).replace(/'/g, "\\'")}')" class="flex items-center justify-between gap-3 bg-[#0b0c18]/75 border border-indigo-500/20 hover:border-amber-400/50 rounded-xl px-3.5 py-2.5 cursor-pointer transition">
                        <div class="flex items-center gap-2.5 min-w-0">
                            <span class="text-lg shrink-0">${medals[idx] || '🏅'}</span>
                            <div class="min-w-0">
                                <div class="text-xs font-bold text-white truncate flex items-center gap-1.5">${escapeHTML(u.name)} ${getRankBadgeHTML(u.email, true)}</div>
                                <div class="text-[10px] text-indigo-200/70">${u.addonCount} ผลงาน • ${escapeHTML(getAccountRole(u.email).th)}</div>
                            </div>
                        </div>
                        <span class="text-xs font-bold text-sky-400 shrink-0">${u.totalDL.toLocaleString()} โหลด</span>
                    </div>`).join('');
            renderMostFollowedCreators();
        }

        // ----- Most Followed Creators Leaderboard -----
        function renderMostFollowedCreators() {
            const el = document.getElementById('most-followed-creators-list');
            if (!el) return;
            const ranked = (state.users || []).map(u => ({ ...u, followerCount: getCreatorFollowers(u.email), ...getUserStats(u.email) }))
                .filter(u => u.followerCount > 0)
                .sort((a, b) => b.followerCount - a.followerCount || b.totalDL - a.totalDL)
                .slice(0, 5);
            const medals = ['🥇', '🥈', '🥉', '4', '5'];
            el.innerHTML = ranked.length ? ranked.map((u, i) => `
                <button type="button" onclick="openCreatorProfile('${escapeHTML(u.email).replace(/'/g, "\\'")}')" class="w-full flex items-center justify-between gap-3 rounded-xl border border-indigo-400/15 bg-[#0b0c18]/70 hover:border-amber-400/50 px-3 py-2.5 text-left">
                    <span class="flex items-center gap-2 min-w-0"><span>${medals[i]}</span><span class="truncate text-xs font-bold text-white">${escapeHTML(u.name || 'สมาชิก')}</span>${getRankBadgeHTML(u.email, true)}</span>
                    <span class="text-xs font-extrabold text-amber-300 shrink-0">${u.followerCount.toLocaleString()} ผู้ติดตาม</span>
                </button>`).join('') : '<div class="text-xs text-slate-400 text-center py-6">ยังไม่มีข้อมูลผู้ติดตาม</div>';
        }

        // ----- Public Creator Profile -----
        function safeSocialUrl(value) {
            const raw = String(value || '').trim();
            if (!raw) return '';
            try {
                const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
                return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
            } catch (_) { return ''; }
        }
        function getCreatorFollowers(email) {
            const target = String(email || '').toLowerCase();
            return (state.users || []).filter(user => Array.isArray(user.following) && user.following.map(x => String(x).toLowerCase()).includes(target)).length;
        }
        function renderCreatorSocials(profile) {
            const socials = profile.socials || {};
            const definitions = [
                ['website','เว็บไซต์','globe'], ['discord','Discord','message-circle'],
                ['youtube','YouTube','youtube'], ['facebook','Facebook','facebook'],
                ['instagram','Instagram','instagram'], ['tiktok','TikTok','music-2'],
                ['x','X','twitter'], ['github','GitHub','github']
            ];
            return definitions.filter(([key]) => socials[key] && safeSocialUrl(socials[key])).map(([key,label,icon]) =>
                `<a href="${escapeHTML(safeSocialUrl(socials[key]))}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-indigo-500/10 border border-indigo-400/20 text-xs text-slate-200 hover:border-amber-400/50"><i data-lucide="${icon}" class="w-4 h-4"></i>${label}</a>`
            ).join('');
        }
        function openCreatorProfile(email, ev) {
            if (ev) ev.stopPropagation();
            email = String(email || '').trim().toLowerCase();
            if (!email) return;
            const u = getUserByEmail(email) || { name: email.split('@')[0], email, joinedAt: '-' };
            const { addonCount, totalDL } = getUserStats(email);
            const userAddons = state.addons.filter(a => a.authorEmail && a.authorEmail.toLowerCase() === email);
            const followers = getCreatorFollowers(email);
            const isOwner = !!state.currentUser && state.currentUser.email.toLowerCase() === email;
            const grouped = userAddons.reduce((groups, addon) => {
                const category = addon.category || 'อื่น ๆ';
                (groups[category] ||= []).push(addon);
                return groups;
            }, {});
            const socialsHTML = renderCreatorSocials(u);
            const adminEmailLine = isAuthorizedAdmin() ? `<p class="text-xs text-amber-300">อีเมลบัญชี: ${escapeHTML(u.email || '')}</p>` : '';
            document.getElementById('modal-creator-body').innerHTML = `
                <div class="flex flex-col sm:flex-row sm:items-start gap-4 border-b border-indigo-500/20 pb-5">
                    <div class="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500/40 to-amber-500/30 border border-indigo-400/50 flex items-center justify-center text-3xl font-extrabold text-white shrink-0 overflow-hidden">
                        ${u.avatarUrl ? `<img src="${escapeHTML(u.avatarUrl)}" alt="Avatar" class="w-full h-full object-cover">` : escapeHTML((u.name || 'U').charAt(0).toUpperCase())}
                    </div>
                    <div class="space-y-2 flex-1 min-w-0">
                        <div class="flex flex-wrap items-center gap-2"><h3 class="text-2xl font-bold text-white">${escapeHTML(u.name)}</h3>${getRankBadgeHTML(email)}</div>
                        <p class="text-xs text-slate-400">${addonCount} ผลงาน • ${totalDL.toLocaleString()} ดาวน์โหลด • ${followers} ผู้ติดตาม • สมาชิกตั้งแต่ ${escapeHTML(u.joinedAt || '-')}</p>
                        ${adminEmailLine}
                        <p class="text-sm text-slate-300 whitespace-pre-wrap">${escapeHTML(u.bio || 'ผู้สร้างคนนี้ยังไม่ได้เพิ่มคำแนะนำตัว')}</p>
                        <div class="flex flex-wrap gap-2">
                            ${!isOwner && state.currentUser ? `<button type="button" onclick="toggleFollowCreator('${escapeHTML(email)}')" class="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold ${isFollowingCreator(email) ? 'bg-slate-700 text-white' : 'bg-amber-400 text-slate-950'}"><i data-lucide="${isFollowingCreator(email) ? 'user-check' : 'user-plus'}" class="w-4 h-4"></i>${isFollowingCreator(email) ? 'กำลังติดตาม' : 'ติดตามผู้สร้าง'}</button>` : ''}
                            ${isOwner ? `<button type="button" onclick="openEditCreatorProfile()" class="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-amber-400 text-slate-950 text-xs font-bold"><i data-lucide="settings" class="w-4 h-4"></i>แก้ไขโปรไฟล์</button>` : ''}
                        </div>
                        ${socialsHTML ? `<div class="flex flex-wrap gap-2 pt-1">${socialsHTML}</div>` : '<p class="text-xs text-slate-500">ยังไม่ได้เพิ่มช่องทาง Social</p>'}
                    </div>
                </div>
                <div class="space-y-3">
                    <h4 class="text-sm font-bold text-white">ผลงานของ ${escapeHTML(u.name)}</h4>
                    ${Object.keys(grouped).length ? Object.entries(grouped).map(([category, items]) => `
                        <section class="space-y-2"><div class="flex items-center justify-between"><h5 class="text-xs font-bold text-amber-300">${escapeHTML(category)}</h5><span class="text-[10px] text-slate-500">${items.length} รายการ</span></div>
                        <div class="grid sm:grid-cols-2 gap-3">${items.map(a => `
                            <button type="button" onclick="closeModal('modal-creator-profile'); openDetailModal('${escapeHTML(a.id)}')" class="text-left bg-[#0b0c18] border border-indigo-500/20 hover:border-amber-400/50 rounded-xl p-3 flex items-center gap-3 transition">
                                <img src="${escapeHTML(a.coverImage || placeholderCover(a.category))}" alt="" class="w-16 h-12 rounded-lg object-cover shrink-0"><span class="min-w-0"><span class="block text-xs font-bold text-white truncate">${escapeHTML(a.title)}</span><span class="block text-[10px] text-sky-400">${Number(a.downloads || 0).toLocaleString()} โหลด • ★ ${getAvgRating(a).toFixed(1)}</span></span>
                            </button>`).join('')}</div></section>`).join('') : '<div class="text-xs text-slate-400 py-5 text-center">ยังไม่มีผลงาน</div>'}
                </div>`;
            openModal('modal-creator-profile');
        }
        function openEditCreatorProfile() {
            if (!state.currentUser) return;
            const u = getUserByEmail(state.currentUser.email);
            if (!u) return;
            const fields = [['website','เว็บไซต์'],['discord','Discord'],['youtube','YouTube'],['facebook','Facebook'],['instagram','Instagram'],['tiktok','TikTok'],['x','X'],['github','GitHub']];
            document.getElementById('edit-creator-profile-body').innerHTML = `
                <form onsubmit="saveCreatorProfile(event)" class="space-y-3">
                    <div class="flex items-center gap-4"><div id="creator-avatar-preview" class="w-20 h-20 rounded-2xl overflow-hidden bg-slate-800 border border-indigo-400/30 flex items-center justify-center text-2xl font-bold text-white">${u.avatarUrl ? `<img src="${escapeHTML(u.avatarUrl)}" class="w-full h-full object-cover" alt="รูปโปรไฟล์">` : escapeHTML((u.name || 'U').charAt(0).toUpperCase())}</div><label class="text-xs text-slate-300 flex-1">รูปโปรไฟล์ (PNG/JPG/WebP ไม่เกิน 1 MB)<input id="creator-edit-avatar" type="file" accept="image/png,image/jpeg,image/webp" onchange="previewCreatorAvatar(event)" class="mt-2 block w-full text-xs text-slate-300"></label></div>
                    <label class="block text-xs text-slate-300">ชื่อที่แสดง<input id="creator-edit-name" maxlength="60" value="${escapeHTML(u.name || '')}" class="mt-1 w-full rounded-xl bg-slate-950 border border-indigo-400/30 px-3 py-2 text-sm text-white"></label>
                    <label class="block text-xs text-slate-300">แนะนำตัว<input id="creator-edit-bio" maxlength="300" value="${escapeHTML(u.bio || '')}" placeholder="แนะนำตัวหรือแนวทางการสร้างผลงาน" class="mt-1 w-full rounded-xl bg-slate-950 border border-indigo-400/30 px-3 py-2 text-sm text-white"></label>
                    <div class="grid sm:grid-cols-2 gap-3">${fields.map(([key,label]) => `<label class="block text-xs text-slate-300">${label}<input id="creator-social-${key}" type="url" value="${escapeHTML(u.socials?.[key] || '')}" placeholder="https://..." class="mt-1 w-full rounded-xl bg-slate-950 border border-indigo-400/30 px-3 py-2 text-sm text-white"></label>`).join('')}</div>
                    <div class="flex justify-end gap-2 pt-2"><button type="button" onclick="closeModal('modal-edit-creator-profile')" class="px-4 py-2 rounded-xl bg-slate-700 text-white text-sm">ยกเลิก</button><button class="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-bold text-sm">บันทึกโปรไฟล์</button></div>
                </form>`;
            openModal('modal-edit-creator-profile');
        }
        function previewCreatorAvatar(event) {
            const file = event.target.files?.[0];
            if (!file) return;
            if (!['image/png','image/jpeg','image/webp'].includes(file.type) || file.size > 1024 * 1024) { showToast('กรุณาเลือกรูป PNG/JPG/WebP ขนาดไม่เกิน 1 MB', 'warning'); event.target.value = ''; return; }
            const reader = new FileReader();
            reader.onload = () => { const preview = document.getElementById('creator-avatar-preview'); if (preview) preview.innerHTML = `<img src="${reader.result}" class="w-full h-full object-cover" alt="ตัวอย่างรูปโปรไฟล์">`; };
            reader.readAsDataURL(file);
        }
        function saveCreatorProfile(event) {
            event.preventDefault();
            if (!state.currentUser) return;
            const u = getUserByEmail(state.currentUser.email);
            if (!u) return;
            u.name = document.getElementById('creator-edit-name').value.trim() || u.name;
            const avatarFile = document.getElementById('creator-edit-avatar')?.files?.[0];
            if (avatarFile) {
                if (avatarFile.size > 1024 * 1024 || !['image/png','image/jpeg','image/webp'].includes(avatarFile.type)) { showToast('รูปโปรไฟล์ต้องเป็น PNG/JPG/WebP และไม่เกิน 1 MB', 'warning'); return; }
                (async () => {
                    const data = await compressImage(avatarFile, 512, 0.82);
                    u.avatarUrl = await uploadImageDataUrl(data, `profiles/${encodeURIComponent(u.email)}`, 'avatar');
                    finishCreatorProfileSave(u);
                })().catch(err => { console.error(err); showToast('อัปโหลดรูปโปรไฟล์ไม่สำเร็จ', 'error'); });
                return;
            }
            finishCreatorProfileSave(u);
        }
        function finishCreatorProfileSave(u) {
            u.bio = document.getElementById('creator-edit-bio').value.trim();
            u.socials = {};
            ['website','discord','youtube','facebook','instagram','tiktok','x','github'].forEach(key => {
                const value = document.getElementById(`creator-social-${key}`).value.trim();
                if (value) {
                    const safe = safeSocialUrl(value);
                    if (safe) u.socials[key] = safe;
                }
            });
            state.currentUser.name = u.name;
            state.addons.forEach(addon => { if (String(addon.authorEmail || '').toLowerCase() === u.email.toLowerCase()) addon.authorName = u.name; });
            writeState(state);
            closeModal('modal-edit-creator-profile');
            showToast('บันทึกโปรไฟล์เรียบร้อยแล้ว', 'success');
            if (document.getElementById('page-dashboard') && !document.getElementById('page-dashboard').classList.contains('hidden')) renderMyProfileSettings();
            openCreatorProfile(u.email);
            applyBranding();
        }

        // ----- Recent Update Badge Helper -----
        function isRecentlyUpdated(createdAt) {
            if (!createdAt) return false;
            const dt = new Date(createdAt.replace(' ', 'T'));
            if (isNaN(dt.getTime())) return false;
            const diffDays = (Date.now() - dt.getTime()) / (1000 * 60 * 60 * 24);
            return diffDays <= 7;
        }

        // ----- Helpers -----
        function nowStr() {
            // Store wall-clock time in Thailand (UTC+7), independent of device timezone.
            const parts = new Intl.DateTimeFormat('en-CA', {
                timeZone: 'Asia/Bangkok', year: 'numeric', month: '2-digit',
                day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
            }).formatToParts(new Date()).reduce((out, part) => {
                if (part.type !== 'literal') out[part.type] = part.value;
                return out;
            }, {});
            return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}`;
        }
        function thaiNowDisplay() {
            return new Intl.DateTimeFormat('th-TH', {
                timeZone: 'Asia/Bangkok', dateStyle: 'long', timeStyle: 'medium'
            }).format(new Date());
        }
        function isAuthorizedAdmin() {
            return !!(state.currentUser && state.currentUser.email.toLowerCase() === ADMIN_EMAIL);
        }
        function isModeratorOrAdmin() {
            if (!state.currentUser) return false;
            if (isAuthorizedAdmin()) return true;
            const u = state.users.find(x => x.email === state.currentUser.email);
            return !!(u && u.rank === 'mod');
        }
        function refreshIcons() {
            if (window.lucide) lucide.createIcons();
        }
        function setActiveNavButton(btnId) {
            document.querySelectorAll('.nav-btn').forEach(b => {
                if (b.id === 'nav-admin') return;
                b.classList.remove('bg-indigo-500/20', 'text-amber-300', 'border-indigo-400/35');
                b.classList.add('border-transparent', 'text-indigo-200/80');
            });
            const target = document.getElementById(btnId);
            if (target && target.id !== 'nav-admin') {
                target.classList.remove('border-transparent', 'text-indigo-200/80');
                target.classList.add('bg-indigo-500/20', 'text-amber-300', 'border-indigo-400/35');
            }
        }
        function scrollToSection(sectionId) {
            const el = document.getElementById(sectionId);
            if (!el) return;
            if (sectionId === 'team-section' || sectionId === 'discord-section') {
                const teamPage = document.getElementById('page-team');
                if (teamPage && teamPage.classList.contains('hidden')) {
                    navigate('team');
                    setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 260);
                    return;
                }
            }
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        let loaderHideTimer = null;
        let loaderFadeTimer = null;
        function applyLoadingBranding() {
            const st = state.settings || {};
            const textEl = document.getElementById('loading-text');
            const iconWrap = document.getElementById('loading-brand-icon');
            if (textEl && st.loadingText) textEl.textContent = st.loadingText;
            if (iconWrap) iconWrap.innerHTML = st.loadingIconDataUrl
                ? `<img src="${escapeHTML(st.loadingIconDataUrl)}" alt="Loading icon" class="w-full h-full object-contain p-2">`
                : '<div class="cube-loader"></div>';
        }
        function showLoader(text = '', ms = 280) {
            const el = document.getElementById('loading-overlay');
            const t = document.getElementById('loading-text');
            if (!el || !t) return;
            const st = state.settings || {};
            applyLoadingBranding();
            t.textContent = text || st.loadingText || 'กำลังโหลด...';
            clearTimeout(loaderHideTimer); clearTimeout(loaderFadeTimer);
            el.classList.remove('hidden', 'opacity-0');
            const duration = Math.max(Number(st.loadingDurationMs) || 1200, Number(ms) || 0);
            loaderHideTimer = setTimeout(() => {
                el.classList.add('opacity-0');
                loaderFadeTimer = setTimeout(() => el.classList.add('hidden'), 260);
            }, duration);
        }
        function showToast(msg, type = 'info') {
            const colors = {
                success: 'bg-emerald-950/95 border-emerald-500/60 text-emerald-200',
                warning: 'bg-amber-950/95 border-amber-500/60 text-amber-200',
                error: 'bg-rose-950/95 border-rose-500/60 text-rose-200',
                info: 'bg-indigo-950/95 border-indigo-400/60 text-indigo-100'
            };
            const el = document.createElement('div');
            el.className = `pointer-events-auto border rounded-xl px-4 py-3 text-xs font-medium shadow-xl fade-in ${colors[type] || colors.info}`;
            el.textContent = msg;
            document.getElementById('toast-container').appendChild(el);
            setTimeout(() => el.remove(), 3200);
        }
        function copyText(text, successMsg = 'คัดลอกเรียบร้อยแล้ว!') {
            if (!text) return;
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try {
                document.execCommand('copy');
                showToast(successMsg, 'success');
            } catch (err) {
                showToast('ไม่สามารถคัดลอกอัตโนมัติได้', 'warning');
            }
            document.body.removeChild(ta);
        }
        function addLog(action) {
            const actor = state.currentUser ? state.currentUser.email : 'guest';
            state.logs.unshift({ id: 'l' + Date.now(), time: nowStr(), actor, action });
            writeState(state);
        }
        function pushNotification(userEmail, message) {
            if (!userEmail) return;
            state.notifications.unshift({
                id: 'n' + Date.now() + Math.floor(Math.random() * 1000),
                userEmail: userEmail.toLowerCase(),
                message,
                read: false,
                createdAt: nowStr()
            });
            writeState(state);
        }
        function getAvgRating(addon) {
            if (!addon.reviews || addon.reviews.length === 0) return 0;
            return addon.reviews.reduce((s, r) => s + r.stars, 0) / addon.reviews.length;
        }
        function parseTags(str) {
            if (!str) return [];
            return str
                .split(/[\s,]+/)
                .map(t => t.trim())
                .filter(Boolean)
                .map(t => t.startsWith('#') ? t : '#' + t)
                .slice(0, 8);
        }
        // ----- Firebase Storage media helpers -----
        async function uploadImageDataUrl(dataUrl, folder, fileName) {
            if (!dataUrl || !String(dataUrl).startsWith('data:image/')) return dataUrl || '';
            if (!addonHubStorage) throw new Error('Firebase Storage ยังไม่พร้อมใช้งาน');
            const response = await fetch(dataUrl);
            const blob = await response.blob();
            const safeName = String(fileName || 'image').replace(/[^a-zA-Z0-9._-]/g, '_');
            const path = `addonhub-media/${folder}/${Date.now()}_${safeName}.jpg`;
            const ref = addonHubStorage.ref().child(path);
            await ref.put(blob, { contentType: blob.type || 'image/jpeg', cacheControl: 'public,max-age=31536000' });
            return await ref.getDownloadURL();
        }
        async function uploadAddonMedia(addon) {
            if (!addonHubStorage) throw new Error('ยังไม่ได้เชื่อมต่อ Firebase Storage');
            if (addon.coverImage?.startsWith('data:image/')) {
                addon.coverImage = await uploadImageDataUrl(addon.coverImage, `addons/${addon.id}`, 'cover');
            }
            const gallery = [];
            for (let i = 0; i < (addon.gallery || []).length; i++) {
                gallery.push(await uploadImageDataUrl(addon.gallery[i], `addons/${addon.id}/gallery`, `image_${i + 1}`));
            }
            addon.gallery = gallery;
        }
        function compressImage(file, maxW = 1000, quality = 0.75) {
            return new Promise((resolve) => {
                const reader = new FileReader();
                reader.onload = (ev) => {
                    const img = new Image();
                    img.onload = () => {
                        const scale = Math.min(1, maxW / img.width);
                        const canvas = document.createElement('canvas');
                        canvas.width = img.width * scale;
                        canvas.height = img.height * scale;
                        const ctx = canvas.getContext('2d');
                        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                        resolve(canvas.toDataURL('image/jpeg', quality));
                    };
                    img.src = ev.target.result;
                };
                reader.readAsDataURL(file);
            });
        }
        function openModal(id) { document.getElementById(id).classList.remove('hidden'); refreshIcons(); }
        function closeModal(id) { document.getElementById(id).classList.add('hidden'); }
        function showConfirmModal({ title = 'ยืนยันการทำรายการ', message = 'คุณต้องการดำเนินการต่อหรือไม่?', confirmText = 'ยืนยัน', danger = true } = {}) {
            return new Promise(resolve => {
                const modal = document.getElementById('modal-confirm-action');
                if (!modal) { resolve(window.confirm(message)); return; }
                document.getElementById('confirm-modal-title').textContent = title;
                document.getElementById('confirm-modal-message').textContent = message;
                const ok = document.getElementById('confirm-modal-ok');
                ok.textContent = confirmText;
                ok.className = `px-4 py-2.5 rounded-xl text-sm font-bold text-white transition ${danger ? 'bg-rose-600 hover:bg-rose-500' : 'bg-indigo-600 hover:bg-indigo-500'}`;
                const finish = value => {
                    modal.classList.add('hidden');
                    ok.onclick = null;
                    document.getElementById('confirm-modal-cancel').onclick = null;
                    resolve(value);
                };
                ok.onclick = () => finish(true);
                document.getElementById('confirm-modal-cancel').onclick = () => finish(false);
                modal.onclick = e => { if (e.target === modal) finish(false); };
                modal.classList.remove('hidden');
                refreshIcons();
            });
        }
        function openLightbox(src) {
            document.getElementById('lightbox-img').src = src;
            openModal('modal-lightbox');
        }
        function placeholderCover(cat) {
            const label = encodeURIComponent(cat || 'AddonHub TH');
            return `https://placehold.co/640x360/13152a/f59e0b?text=${label}`;
        }

        // ----- Account Roles (Visitor / Add-on Developer / Admin) -----
        function getUserByEmail(email) {
            if (!email) return null;
            return state.users.find(x => (x.email || '').toLowerCase() === email.toLowerCase()) || null;
        }
        function getUserStats(email) {
            const userAddons = state.addons.filter(a => a.authorEmail && a.authorEmail.toLowerCase() === email.toLowerCase());
            const totalDL = userAddons.reduce((s, a) => s + (Number(a.downloads) || 0), 0);
            return { addonCount: userAddons.length, totalDL };
        }
        function getAccountRole(email) {
            const u = getUserByEmail(email);
            const isAdmin = !!u && (String(u.email || '').toLowerCase() === ADMIN_EMAIL.toLowerCase()
                || u.role === 'admin' || u.rank === 'admin');
            if (isAdmin) return {
                key: 'admin', label: 'Admin', th: 'แอดมิน', icon: '👑',
                cls: 'bg-amber-400/20 text-amber-300 border-amber-400/45'
            };
            const { addonCount } = getUserStats(email);
            if (addonCount > 0) return {
                key: 'developer', label: 'Add-on Developer', th: 'ผู้พัฒนา Add On', icon: '🛠️',
                cls: 'bg-sky-500/20 text-sky-300 border-sky-400/40'
            };
            return {
                key: 'visitor', label: 'Visitor', th: 'ผู้เยี่ยมชม', icon: '👤',
                cls: 'bg-slate-700/40 text-slate-300 border-slate-500/35'
            };
        }
        function getRankBadgeHTML(email, compact = false) {
            const r = getAccountRole(email);
            const text = compact ? `${r.icon} ${r.label}` : `${r.icon} ${r.th}`;
            return `<span title="${escapeHTML(r.th)}" class="inline-flex items-center px-1.5 py-0.5 rounded-md border text-[10px] font-semibold whitespace-nowrap ${r.cls}">${escapeHTML(text)}</span>`;
        }
        // Legacy helper retained for existing templates; it now shows the single account role.
        function getAutoTierBadgeHTML(email) {
            return getRankBadgeHTML(email);
        }

        // ----- Creator Following -----
        function getFollowingList() {
            if (!state.currentUser) return [];
            const account = getUserByEmail(state.currentUser.email);
            return Array.isArray(account?.following) ? account.following : (Array.isArray(state.currentUser.following) ? state.currentUser.following : []);
        }
        function isFollowingCreator(email) {
            return getFollowingList().includes(String(email || '').toLowerCase());
        }
        function toggleFollowCreator(email) {
            if (!state.currentUser) { showToast('กรุณาเข้าสู่ระบบก่อนติดตามผู้พัฒนา', 'warning'); return; }
            email = String(email || '').toLowerCase();
            if (!email || email === state.currentUser.email.toLowerCase()) return;
            const me = getUserByEmail(state.currentUser.email);
            if (!me) return;
            if (!Array.isArray(me.following)) me.following = [];
            if (me.following.includes(email)) {
                me.following = me.following.filter(x => x !== email);
                showToast('เลิกติดตามผู้พัฒนาแล้ว', 'info');
            } else {
                me.following.push(email);
                showToast('กำลังติดตามผู้พัฒนาแล้ว', 'success');
            }
            state.currentUser.following = [...me.following];
            writeState(state);
            openCreatorProfile(email);
            renderNotifications();
        }
        function notifyCreatorFollowers(addon) {
            const followers = (state.users || []).filter(u => Array.isArray(u.following) && u.following.includes(String(addon.authorEmail || '').toLowerCase()));
            const noticeTime = nowStr();
            followers.forEach(user => {
                const email = String(user.email || '').toLowerCase();
                if (!email || email === String(addon.authorEmail || '').toLowerCase()) return;
                state.notifications.unshift({
                    id: `creator_${addon.id}_${email.replace(/[^a-z0-9]/gi, '_')}`,
                    userEmail: email, type: 'ผู้พัฒนาที่ติดตาม', kind: 'creator-addon',
                    creatorEmail: addon.authorEmail, addonId: addon.id,
                    message: `${addon.authorName || 'ผู้พัฒนาที่คุณติดตาม'} เผยแพร่ผลงานใหม่: ${addon.title}`,
                    read: false, createdAt: noticeTime
                });
            });
        }

        // ----- Notifications Bell -----
        function getMyNotifications() {
            if (!state.currentUser) return [];
            return (state.notifications || []).filter(n => n.userEmail === state.currentUser.email.toLowerCase());
        }
        function markMyNotificationsRead() {
            if (!state.currentUser) return;
            let changed = false;
            (state.notifications || []).forEach(n => {
                if (n.userEmail === state.currentUser.email.toLowerCase() && !n.read) {
                    n.read = true; changed = true;
                }
            });
            if (changed) writeState(state);
            applyBranding();
        }
        function toggleNotifDropdown(force) {
            const el = document.getElementById('notif-dropdown');
            const shouldShow = typeof force === 'boolean' ? force : el.classList.contains('hidden');
            if (shouldShow) {
                // Viewing the notification center clears the red unread indicator immediately.
                markMyNotificationsRead();
                renderNotifications();
                el.classList.remove('hidden');
            } else {
                el.classList.add('hidden');
            }
            refreshIcons();
        }
        function renderNotifications() {
            const list = getMyNotifications();
            const container = document.getElementById('notif-list');
            if (!container) return;
            const sorted = list.slice().sort((a,b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
            container.innerHTML = sorted.length === 0
                ? `<div class="text-xs text-slate-400 text-center py-6">ยังไม่มีการแจ้งเตือน</div>`
                : sorted.map(n => `
                    <button type="button" onclick="openNotification('${escapeHTML(n.id)}')" class="w-full text-left rounded-xl p-3 border text-xs space-y-1 transition hover:border-amber-400/50 ${n.read ? 'bg-[#0b0c18]/60 border-indigo-500/15 text-slate-400' : 'bg-indigo-500/15 border-indigo-400/40 text-white'}">
                        <div class="flex items-center gap-2">
                            <span class="text-[9px] uppercase tracking-wide px-2 py-0.5 rounded bg-indigo-400/15 text-indigo-300">${escapeHTML(n.type || 'ทั่วไป')}</span>
                            <span class="flex-1"></span>
                            ${n.read ? '' : '<span class="w-2 h-2 rounded-full bg-rose-500"></span>'}
                        </div>
                        <div class="leading-relaxed">${escapeHTML(n.message)}</div>
                        <div class="text-[10px] text-slate-500">${escapeHTML(n.createdAt)}</div>
                    </button>`).join('');
        }
        function openNotification(id) {
            const n = (state.notifications || []).find(x => x.id === id);
            if (!n) return;
            n.read = true;
            writeState(state);
            toggleNotifDropdown(false);
            applyBranding();
            if (n.type === 'ประกาศ Admin' || n.kind === 'announcement') {
                navigate('team');
                setTimeout(() => {
                    const card = document.querySelector(`[data-announcement-id="${CSS.escape(n.announcementId || n.refId || '')}"]`);
                    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 250);
            } else if (n.type === 'ผู้พัฒนาที่ติดตาม' || n.kind === 'creator-addon') {
                navigate('explore');
                setTimeout(() => openDetailModal(n.addonId || n.refId), 250);
            } else if (n.addonId || n.refId) {
                navigate('explore');
                setTimeout(() => openDetailModal(n.addonId || n.refId), 250);
            } else if (n.creatorEmail) {
                openCreatorProfile(n.creatorEmail);
            }
        }
        function markAllNotificationsRead() { markMyNotificationsRead(); renderNotifications(); }

        // ----- Copy Share Link (iFrame Safe) -----
        function copyShareLink(addonId) {
            const url = `${window.location.origin}${window.location.pathname}?id=${encodeURIComponent(addonId)}`;
            copyText(url, 'คัดลอกลิงก์ผลงานเรียบร้อยแล้ว!');
        }

        // ----- Branding, Hero UI, Discord & Header -----
        function applyBranding() {
            const st = state.settings;
            document.getElementById('header-site-title').textContent = st.siteTitle;
            document.getElementById('header-site-subtitle').textContent = st.siteSubtitle;
            document.getElementById('site-announcement-text').textContent = st.announcement;

            const logoWrap = document.getElementById('header-logo-wrap');
            if (st.logoDataUrl) {
                logoWrap.innerHTML = `<img src="${escapeHTML(st.logoDataUrl)}" class="w-full h-full object-cover" alt="Logo">`;
            } else {
                logoWrap.innerHTML = `<i data-lucide="box" class="w-5 h-5 text-amber-300"></i>`;
            }

            const heroBgImg = document.getElementById('hero-bg-img');
            const heroDefaultArt = document.getElementById('hero-default-art');
            if (st.heroBgDataUrl) {
                heroBgImg.src = st.heroBgDataUrl;
                heroBgImg.classList.remove('hidden');
                heroDefaultArt.classList.add('hidden');
            } else {
                heroBgImg.classList.add('hidden');
                heroDefaultArt.classList.remove('hidden');
            }

            const heroCornerIcon = document.getElementById('hero-corner-icon-wrap');
            if (st.logoDataUrl) {
                heroCornerIcon.innerHTML = `<img src="${escapeHTML(st.logoDataUrl)}" class="w-8 h-8 rounded-lg object-cover border border-white/40" alt="Icon">`;
            } else {
                heroCornerIcon.innerHTML = `<span class="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.85)]"></span><span class="w-2.5 h-2.5 rounded-full bg-white/85"></span>`;
            }

            document.getElementById('hero-corner-label').textContent = st.heroCornerLabel;
            document.getElementById('hero-greeting').textContent = st.heroGreeting;
            document.getElementById('hero-big-year').textContent = st.heroYear;
            document.getElementById('hero-headline').textContent = st.heroHeadline;
            document.getElementById('hero-description').textContent = st.heroDescription;
            document.getElementById('hero-tagline').textContent = st.heroTagline;
            document.getElementById('hero-copyright').textContent = st.heroCopyright;

            // Apply Discord branding
            const dName = st.discordServerName || 'AddonHub TH Community';
            const dUrl = st.discordInviteUrl || 'https://discord.gg/addonhubth';
            const dTag = st.discordContactTag || '@AddonHubTH';
            const dDesc = st.discordInviteDesc || 'เข้าร่วมเซิร์ฟเวอร์ Discord ของเราเพื่อพูดคุยแลกเปลี่ยนความรู้ แจ้งปัญหา และอัปเดตมอดใหม่ก่อนใคร';
            document.getElementById('discord-server-name').textContent = dName;
            document.getElementById('discord-invite-desc').textContent = dDesc;
            document.getElementById('discord-join-link').href = dUrl;
            document.getElementById('footer-discord-link').href = dUrl;
            document.getElementById('discord-contact-tag-btn').textContent = dTag;

            const verOpts = st.versions.map(v => `<option value="${escapeHTML(v)}">${escapeHTML(v)}</option>`).join('');
            document.getElementById('explore-version').innerHTML = verOpts;
            document.getElementById('up-version').innerHTML = verOpts;
            document.getElementById('edit-version').innerHTML = verOpts;

            const catOpts = st.subCategories.map(c => `<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join('');
            document.getElementById('up-category').innerHTML = catOpts;
            document.getElementById('edit-category').innerHTML = catOpts;

            const authArea = document.getElementById('header-auth-area');
            const navDash = document.getElementById('nav-dashboard');
            const navAdmin = document.getElementById('nav-admin');

            if (state.currentUser) {
                navDash.classList.remove('hidden');
                if (isAuthorizedAdmin()) navAdmin.classList.remove('hidden');
                else navAdmin.classList.add('hidden');
                const unreadCount = getMyNotifications().filter(n => !n.read).length;
                authArea.innerHTML = `
                    <button onclick="toggleNotifDropdown()" title="การแจ้งเตือน" class="relative p-2 rounded-xl bg-[#13152a] border border-indigo-500/25 text-indigo-200 hover:text-amber-300 transition">
                        <i data-lucide="bell" class="w-4 h-4"></i>
                        ${unreadCount > 0 ? `<span class="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">${unreadCount}</span>` : ''}
                    </button>
                    <div class="hidden sm:flex flex-col text-right mr-1">
                        <span class="text-xs font-semibold text-white leading-tight flex items-center justify-end gap-1.5">${escapeHTML(state.currentUser.name)} ${getRankBadgeHTML(state.currentUser.email, true)}</span>
                        <span class="text-[10px] text-indigo-300">${escapeHTML(getAccountRole(state.currentUser.email).icon + ' ' + getAccountRole(state.currentUser.email).th)}</span>
                    </div>
                    <button onclick="logout()" class="px-3 py-1.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 hover:bg-rose-500/25 text-xs font-medium">ออก</button>
                `;
            } else {
                navDash.classList.add('hidden');
                navAdmin.classList.add('hidden');
                authArea.innerHTML = `<button onclick="navigate('auth')" class="px-4 py-2 rounded-xl studio-btn-primary text-white text-xs font-semibold">เข้าสู่ระบบ</button>`;
            }
            refreshIcons();
        }

        // ----- Navigation -----
        // Page routing: เก็บหน้าปัจจุบันไว้ใน URL เพื่อให้กด F5 แล้วกลับมาหน้าเดิม
        const VALID_PAGES = ['auth', 'explore', 'team', 'dashboard', 'admin'];
        function getPageFromUrl() {
            const route = (window.location.hash || '').replace(/^#\/?/, '').split(/[?&]/)[0];
            return VALID_PAGES.includes(route) ? route : 'explore';
        }

        let lastNavigationAt = 0;
        function navigate(page, fromHistory = false) {
            const now = Date.now();
            const cooldown = Math.max(0, Math.min(5000, Number(state.settings?.navigationCooldownMs) || 0));
            if (!fromHistory && cooldown && now - lastNavigationAt < cooldown) return;
            if (!fromHistory) lastNavigationAt = now;
            toggleNotifDropdown(false);
            if (page === 'dashboard' && !state.currentUser) { showToast('กรุณาเข้าสู่ระบบก่อนเข้าหน้าโปรไฟล์', 'warning'); page = 'auth'; }
            if (page === 'admin' && !isAuthorizedAdmin()) { showToast('ไม่มีสิทธิ์เข้าถึงแผงควบคุมแอดมิน', 'error'); page = 'explore'; }

            if (!VALID_PAGES.includes(page)) page = 'explore';
            // ใช้ hash route แทนการเปลี่ยนหน้าแบบไม่บันทึกประวัติ
            if (!fromHistory && window.location.hash !== `#/${page}`) {
                window.history.pushState({ page }, '', `#/${page}`);
            }

            showLoader('กำลังเปิดหน้า...', 200);
            ['auth', 'explore', 'team', 'dashboard', 'admin'].forEach(p => {
                const sec = document.getElementById(`page-${p}`);
                if (sec) sec.classList.toggle('hidden', p !== page);
            });

            setActiveNavButton(`nav-${page}`);

            if (page === 'explore') { renderSubCategoryPills(); renderExploreGrid(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
            if (page === 'team') { renderCommunityAnnouncements(); renderTopCreators(); renderRecentlyViewed(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
            if (page === 'dashboard') { switchUserTab('my_addons'); window.scrollTo({ top: 0, behavior: 'smooth' }); }
            if (page === 'admin') { switchAdminTab('overview'); window.scrollTo({ top: 0, behavior: 'smooth' }); }
            refreshIcons();
        }

        // ----- Auth Handlers -----
        function setAuthMode(mode) {
            ['login', 'register', 'forgot'].forEach(m => {
                const form = document.getElementById(`form-${m}`);
                if (form) form.classList.toggle('hidden', m !== mode);
                const t = document.getElementById(`auth-tab-${m}`);
                if (t) t.className = m === mode
                    ? 'py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white transition'
                    : 'py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-white transition';
            });
        }
        function completeLogin(userObj) {
            if (userObj.banned) { showToast('บัญชีนี้ถูกระงับการใช้งานโดยแอดมิน', 'error'); return; }
            userObj.loginCount = (userObj.loginCount || 0) + 1;
            if (!userObj.rank) userObj.rank = userObj.email === ADMIN_EMAIL ? 'admin' : 'member';
            state.currentUser = userObj;
            if (!Array.isArray(state.loginLogs)) state.loginLogs = [];
            state.loginLogs.unshift({
                id: 'll' + Date.now() + Math.floor(Math.random() * 1000),
                time: nowStr(),
                email: userObj.email,
                name: userObj.name,
                provider: userObj.provider || 'email',
                rank: userObj.rank,
                status: 'สำเร็จ'
            });
            if (state.loginLogs.length > 200) state.loginLogs = state.loginLogs.slice(0, 200);
            writeState(state);
            addLog(`เข้าสู่ระบบสำเร็จ (${userObj.provider || 'email'})`);
            applyBranding();
            showToast(`ยินดีต้อนรับ ${userObj.name}!`, 'success');
            navigate(isAuthorizedAdmin() ? 'admin' : 'explore');
        }
        function handleStandardLogin(e) {
            if (e) e.preventDefault();
            showToast('เว็บไซต์นี้รองรับการเข้าสู่ระบบด้วย Google เท่านั้น', 'info');
            signInWithGoogle();
        }
        function handleRegister(e) {
            if (e) e.preventDefault();
            showToast('ไม่ต้องสมัครสมาชิกแยก กดเข้าสู่ระบบด้วย Google ได้เลย', 'info');
            signInWithGoogle();
        }
        function handleForgotPassword(e) {
            if (e) e.preventDefault();
            showToast('ไม่ต้องใช้รหัสผ่านเว็บไซต์ กรุณาเข้าสู่ระบบด้วย Google', 'info');
            signInWithGoogle();
        }
        async function signInWithGoogle() {
            if (!addonHubAuth) {
                if (!initAddonHubFirebase() || !addonHubAuth) {
                    showToast('ยังเชื่อมต่อ Firebase Authentication ไม่ได้ กรุณาตรวจสอบ Firebase Config', 'error');
                    return;
                }
            }
            try {
                const provider = new firebase.auth.GoogleAuthProvider();
                provider.setCustomParameters({ prompt: 'select_account' });
                await addonHubAuth.signInWithPopup(provider);
            } catch (err) {
                console.error('[AddonHub Google Login]', err);
                const messages = {
                    'auth/popup-closed-by-user': 'คุณปิดหน้าต่างเข้าสู่ระบบก่อนดำเนินการเสร็จ',
                    'auth/popup-blocked': 'เบราว์เซอร์บล็อกหน้าต่าง Google กรุณาอนุญาต Popup',
                    'auth/unauthorized-domain': 'โดเมนเว็บไซต์นี้ยังไม่ได้เพิ่มใน Firebase Authorized domains',
                    'auth/operation-not-allowed': 'กรุณาเปิดใช้งาน Google Provider ใน Firebase Authentication'
                };
                showToast(messages[err.code] || `เข้าสู่ระบบ Google ไม่สำเร็จ: ${err.message || err.code}`, 'error');
            }
        }
        function openGoogleLoginModal() { signInWithGoogle(); }
        function handleGoogleLogin(e) { if (e) e.preventDefault(); signInWithGoogle(); }
        async function logout() {
            addLog('ออกจากระบบ');
            if (addonHubAuth && addonHubAuth.currentUser) {
                try { await addonHubAuth.signOut(); } catch (err) { console.warn('Firebase signOut failed', err); }
            }
            state.currentUser = null;
            writeState(state);
            applyBranding();
            showToast('ออกจากระบบเรียบร้อยแล้ว', 'info');
            navigate('explore');
        }

        // ----- Explore Page & Hero Quick Filters -----
        function quickFilterFromHero(mainCat, subCat) {
            activeMainCat = mainCat;
            activeSubCat = subCat;
            setMainCategory(mainCat);
            renderSubCategoryPills();
            renderExploreGrid();
            document.getElementById('explore-catalog').scrollIntoView({ behavior: 'smooth' });
        }
        function filterByTag(tag) {
            document.getElementById('explore-search').value = tag;
            closeModal('modal-detail');
            navigate('explore');
            document.getElementById('explore-catalog').scrollIntoView({ behavior: 'smooth' });
        }
        function setMainCategory(cat) {
            activeMainCat = cat;
            document.getElementById('main-cat-all').className = cat === 'all'
                ? 'px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-indigo-600 text-white transition'
                : 'px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-indigo-200/70 hover:text-white transition';
            document.getElementById('main-cat-picks').className = cat === 'admin_picks'
                ? 'px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-amber-500 text-slate-950 flex items-center gap-1.5 transition'
                : 'px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-amber-300 hover:text-amber-200 flex items-center gap-1.5 transition';
            renderExploreGrid();
        }
        function renderSubCategoryPills() {
            const cats = ['all', ...state.settings.subCategories];
            document.getElementById('explore-subcats').innerHTML = cats.map(c => `
                <button onclick="setSubCategory('${escapeHTML(c).replace(/'/g, "\\'")}')" class="px-3.5 py-1.5 rounded-full text-xs font-medium border transition ${activeSubCat === c ? 'bg-indigo-500/25 border-amber-400/70 text-amber-300' : 'bg-[#13152a] border-indigo-500/20 text-indigo-200/75 hover:text-white'}">
                    ${c === 'all' ? 'ทั้งหมดทุกประเภท' : escapeHTML(c)}
                </button>`).join('');
        }
        function setSubCategory(c) {
            activeSubCat = c;
            renderSubCategoryPills();
            renderExploreGrid();
        }
        function toggleFavorite(addonId, ev) {
            if (ev) ev.stopPropagation();
            if (!state.currentUser) {
                showToast('กรุณาเข้าสู่ระบบก่อนบันทึก Addon ที่ชอบ', 'warning');
                closeModal('modal-detail');
                navigate('auth');
                return;
            }
            const u = state.users.find(x => x.email === state.currentUser.email);
            if (!u) return;
            if (!u.favorites) u.favorites = [];
            const idx = u.favorites.indexOf(addonId);
            if (idx >= 0) { u.favorites.splice(idx, 1); showToast('นำออกจากที่บันทึกไว้แล้ว', 'info'); }
            else { u.favorites.push(addonId); showToast('บันทึกไว้ในโปรไฟล์ของคุณแล้ว', 'success'); }
            state.currentUser.favorites = [...u.favorites];
            writeState(state);
            renderExploreGrid();
            if (!document.getElementById('page-dashboard').classList.contains('hidden')) renderUserDashboard();
        }
        function buildAddonCard(a) {
            const avg = getAvgRating(a);
            const isFav = state.currentUser && (state.currentUser.favorites || []).includes(a.id);
            const cover = a.coverImage || placeholderCover(a.category);
            const favTitle = state.currentUser ? (isFav ? 'นำออกจากที่บันทึกไว้' : 'บันทึกที่ชอบ') : 'กรุณาเข้าสู่ระบบก่อนบันทึก';
            const tagsHTML = (a.tags || []).slice(0, 2).map(t => `<span class="text-[10px] text-sky-300/90">${escapeHTML(t)}</span>`).join(' ');
            const isNew = isRecentlyUpdated(a.createdAt);
            const platformBadge = a.platform
                ? `<span class="text-[10px] px-2 py-0.5 rounded-md bg-sky-500/15 text-sky-300 border border-sky-400/30">${escapeHTML(a.platform)}</span>`
                : '';
            return `
                <div onclick="openDetailModal('${escapeHTML(a.id)}')" class="studio-panel rounded-2xl overflow-hidden flex flex-col cursor-pointer group hover:border-amber-400/50 transition duration-200">
                    <div class="relative aspect-video bg-[#0b0c18] overflow-hidden">
                        <img src="${escapeHTML(cover)}" alt="${escapeHTML(a.title)}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300">
                        <div class="absolute top-2 left-2 flex flex-wrap gap-1">
                            ${a.isAdminPick ? `<span class="px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 font-bold text-[10px] shadow">⭐ แนะนำ</span>` : ''}
                            ${isNew ? `<span class="px-2 py-0.5 rounded-md bg-sky-500 text-white font-bold text-[10px] shadow">UPDATED</span>` : ''}
                        </div>
                        <button onclick="toggleFavorite('${escapeHTML(a.id)}', event)" title="${favTitle}" class="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/85 flex items-center justify-center transition">
                            <i data-lucide="heart" class="w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : 'text-white'}"></i>
                        </button>
                    </div>
                    <div class="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div class="space-y-1.5">
                            <div class="flex flex-wrap items-center gap-1.5">
                                <span class="text-[10px] px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-200 border border-indigo-400/30">${escapeHTML(a.category)}</span>
                                <span class="text-[10px] px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">${escapeHTML(a.version)}</span>
                                ${platformBadge}
                            </div>
                            <h3 class="font-bold text-white text-sm line-clamp-1 group-hover:text-amber-300 transition">${escapeHTML(a.title)}</h3>
                            <div class="flex flex-wrap items-center gap-1.5 text-[11px] text-indigo-200/70">
                                <button type="button" onclick="openCreatorProfile('${escapeHTML(a.authorEmail).replace(/'/g, "\\'")}', event)" class="hover:text-amber-300 hover:underline transition">โดย ${escapeHTML(a.authorName)}</button>
                                ${getRankBadgeHTML(a.authorEmail, true)}
                            </div>
                            ${tagsHTML ? `<div class="flex flex-wrap gap-1.5 pt-0.5">${tagsHTML}</div>` : ''}
                        </div>
                        <div class="flex items-center justify-between pt-2 border-t border-indigo-500/15 text-xs text-slate-300">
                            <span class="flex items-center gap-1"><i data-lucide="download" class="w-3.5 h-3.5 text-sky-400"></i> ${a.downloads.toLocaleString()}</span>
                            <span class="flex items-center gap-1"><i data-lucide="star" class="w-3.5 h-3.5 text-amber-400 fill-amber-400"></i> ${avg.toFixed(1)} (${a.reviews.length})</span>
                        </div>
                    </div>
                </div>`;
        }
        function renderExploreGrid() {
            const q = document.getElementById('explore-search').value.trim().toLowerCase();
            const ver = document.getElementById('explore-version').value;
            const sort = document.getElementById('explore-sort').value;

            let list = state.addons.filter(a => {
                if (activeMainCat === 'admin_picks' && !a.isAdminPick) return false;
                if (activeSubCat !== 'all' && a.category !== activeSubCat) return false;
                if (ver && ver !== 'ทุกเวอร์ชัน' && a.version !== ver) return false;
                if (q) {
                    const tagStr = (a.tags || []).join(' ').toLowerCase();
                    if (
                        !a.title.toLowerCase().includes(q) &&
                        !a.category.toLowerCase().includes(q) &&
                        !a.authorName.toLowerCase().includes(q) &&
                        !tagStr.includes(q)
                    ) return false;
                }
                return true;
            });

            if (sort === 'downloads') list.sort((a, b) => b.downloads - a.downloads);
            else if (sort === 'rating') list.sort((a, b) => getAvgRating(b) - getAvgRating(a));
            else list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));

            const grid = document.getElementById('explore-grid');
            grid.innerHTML = list.length === 0
                ? `<div class="col-span-full studio-panel rounded-2xl p-12 text-center text-indigo-200/60 text-sm">ไม่พบ Addon / Picular / Mod ตามเงื่อนไขที่เลือก</div>`
                : list.map(buildAddonCard).join('');
            refreshIcons();
        }

        // ----- Detail Modal, Tags, Changelog, Share & Review System -----
        function openDetailModal(id) {
            const a = state.addons.find(x => x.id === id);
            if (!a) return;
            addRecentlyViewed(id);
            selectedReviewStars = 0;
            const avg = getAvgRating(a);
            const isFav = state.currentUser && (state.currentUser.favorites || []).includes(a.id);
            const cover = a.coverImage || placeholderCover(a.category);
            const canDeleteRev = isModeratorOrAdmin();
            const ytEmbed = getYouTubeEmbedUrl(a.youtubeUrl);
            const isAuthor = state.currentUser && state.currentUser.email === a.authorEmail;

            document.getElementById('modal-detail-body').innerHTML = `
                <div class="aspect-video w-full bg-[#0b0c18] overflow-hidden">
                    <img src="${escapeHTML(cover)}" onclick="openLightbox('${escapeHTML(cover)}')" class="w-full h-full object-cover cursor-zoom-in">
                </div>
                <div class="p-5 sm:p-6 space-y-5">
                    <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div class="space-y-2">
                            <div class="flex flex-wrap gap-1.5">
                                ${a.isAdminPick ? `<span class="px-2 py-0.5 rounded-md bg-amber-400 text-slate-950 font-bold text-[11px]">⭐ แนะนำ</span>` : ''}
                                <span class="px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 text-[11px]">${escapeHTML(a.category)}</span>
                                <span class="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[11px]">${escapeHTML(a.version)}</span>
                                ${a.platform ? `<span class="px-2 py-0.5 rounded-md bg-sky-500/15 text-sky-300 border border-sky-400/30 text-[11px]">${escapeHTML(a.platform)}</span>` : ''}
                            </div>
                            <h2 class="text-xl font-bold text-white">${escapeHTML(a.title)}</h2>
                            <div class="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                                <button type="button" onclick="openCreatorProfile('${escapeHTML(a.authorEmail).replace(/'/g, "\\'")}', event)" class="hover:underline">โดย <strong class="text-white hover:text-amber-300">${escapeHTML(a.authorName)}</strong></button>
                                ${getRankBadgeHTML(a.authorEmail)}
                                ${getAutoTierBadgeHTML(a.authorEmail)}
                            </div>
                            <div class="text-xs text-slate-400">อัปเดต ${escapeHTML(a.createdAt)} • <span class="text-sky-400 font-semibold">${a.downloads.toLocaleString()} ดาวน์โหลด</span> • <span class="text-amber-400 font-semibold">★ ${avg.toFixed(1)} (${a.reviews.length} รีวิว)</span></div>
                            ${(a.tags && a.tags.length > 0) ? `
                                <div class="flex flex-wrap gap-1.5 pt-1">
                                    ${a.tags.map(t => `<button type="button" onclick="filterByTag('${escapeHTML(t).replace(/'/g, "\\'")}')" class="px-2 py-0.5 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-[11px] hover:bg-sky-500/25 transition">${escapeHTML(t)}</button>`).join('')}
                                </div>` : ''}
                        </div>
                        <div class="flex flex-wrap items-center gap-2 shrink-0">
                            <button onclick="copyShareLink('${escapeHTML(a.id)}')" title="คัดลอกลิงก์แชร์" class="p-2.5 rounded-xl border border-indigo-500/25 bg-[#0b0c18] text-sky-300 hover:border-sky-400 transition">
                                <i data-lucide="share-2" class="w-4 h-4"></i>
                            </button>
                            <button onclick="toggleFavorite('${escapeHTML(a.id)}')" title="${state.currentUser ? (isFav ? 'นำออกจากที่บันทึกไว้' : 'บันทึกที่ชอบ') : 'กรุณาเข้าสู่ระบบก่อนบันทึก'}" class="p-2.5 rounded-xl border border-indigo-500/25 bg-[#0b0c18] hover:border-rose-500/50 transition">
                                <i data-lucide="heart" class="w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : 'text-slate-300'}"></i>
                            </button>
                            <button onclick="triggerDownload('${escapeHTML(a.id)}')" title="${state.currentUser ? 'เปิดลิงก์ดาวน์โหลด' : 'กรุณาเข้าสู่ระบบก่อนดาวน์โหลด'}" class="px-5 py-2.5 rounded-xl studio-btn-primary text-white font-semibold text-sm flex items-center gap-2">
                                <i data-lucide="${state.currentUser ? 'external-link' : 'lock'}" class="w-4 h-4"></i> ${state.currentUser ? 'ดาวน์โหลด' : 'เข้าสู่ระบบเพื่อโหลด'}
                            </button>
                        </div>
                    </div>

                    ${(a.gallery && a.gallery.length > 0) ? `
                        <div class="space-y-2">
                            <h4 class="text-xs font-semibold text-slate-300">รูปภาพตัวอย่าง (คลิกเพื่อขยาย)</h4>
                            <div class="flex flex-wrap gap-2">
                                ${a.gallery.map(img => `<img src="${escapeHTML(img)}" onclick="openLightbox('${escapeHTML(img)}')" class="w-24 h-16 object-cover rounded-lg border border-indigo-500/25 cursor-zoom-in hover:opacity-90">`).join('')}
                            </div>
                        </div>` : ''}

                    <div class="bg-[#0b0c18] border border-indigo-500/20 rounded-xl p-4 space-y-1.5">
                        <h4 class="text-xs font-semibold text-amber-300">คำอธิบาย & วิธีติดตั้ง</h4>
                        <p class="text-sm text-slate-200 whitespace-pre-line leading-relaxed">${escapeHTML(a.description || 'ไม่มีคำอธิบายเพิ่มเติม')}</p>
                    </div>

                    ${ytEmbed ? `
                        <div class="bg-[#0b0c18] border border-rose-500/30 rounded-xl p-4 space-y-2">
                            <h4 class="text-xs font-semibold text-rose-300 flex items-center gap-1.5"><i data-lucide="play-circle" class="w-4 h-4"></i> วิดีโอตัวอย่าง / รีวิว</h4>
                            <div class="aspect-video w-full rounded-lg overflow-hidden">
                                <iframe src="${escapeHTML(ytEmbed)}" class="w-full h-full" allowfullscreen frameborder="0"></iframe>
                            </div>
                        </div>` : ''}

                    ${a.changelog ? `
                        <div class="bg-[#0b0c18] border border-sky-500/25 rounded-xl p-4 space-y-1.5">
                            <h4 class="text-xs font-semibold text-sky-300 flex items-center gap-1.5"><i data-lucide="history" class="w-3.5 h-3.5"></i> บันทึกการอัปเดต (Changelog)</h4>
                            <p class="text-xs text-slate-200 whitespace-pre-line leading-relaxed">${escapeHTML(a.changelog)}</p>
                        </div>` : ''}

                    <!-- Interactive 1-5 Star Review Section -->
                    <div class="bg-[#0b0c18] border border-indigo-500/20 rounded-xl p-4 space-y-3">
                        <h4 class="text-sm font-bold text-white flex items-center gap-2"><i data-lucide="star" class="w-4 h-4 text-amber-400"></i> รีวิวและให้คะแนน (${a.reviews.length})</h4>
                        <form onsubmit="submitReview(event, '${escapeHTML(a.id)}')" class="space-y-3 border-b border-indigo-500/20 pb-4">
                            <div class="flex flex-wrap items-center gap-3">
                                <div class="flex items-center gap-1" id="star-selector">
                                    ${[1,2,3,4,5].map(n => `<button type="button" onclick="selectReviewStar(${n})" class="star-btn p-1 text-slate-600 hover:text-amber-400 transition" data-star="${n}"><i data-lucide="star" class="w-6 h-6"></i></button>`).join('')}
                                </div>
                                <span id="star-label" class="text-xs text-slate-400">กรุณาเลือกคะแนนดาว</span>
                            </div>
                            <textarea id="rev-comment" rows="2" required placeholder="เขียนความคิดเห็นเกี่ยวกับผลงานนี้..." class="w-full bg-[#13152a] border border-indigo-500/25 rounded-xl px-3.5 py-2 text-xs text-white outline-none focus:border-amber-400"></textarea>
                            <button type="submit" class="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold">ส่งรีวิว</button>
                        </form>
                        <div class="space-y-2 max-h-60 overflow-y-auto pr-1">
                            ${a.reviews.length === 0 ? '<div class="text-xs text-slate-500">ยังไม่มีรีวิว เป็นคนแรกที่รีวิวผลงานนี้เลย!</div>' : a.reviews.map((r, idx) => `
                                <div class="bg-[#13152a] border border-indigo-500/20 rounded-lg p-3 space-y-1.5">
                                    <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                                        <div class="flex flex-wrap items-center gap-1.5">
                                            <span class="font-semibold text-white">${escapeHTML(r.userName)}</span>
                                            ${getRankBadgeHTML(r.userEmail, true)}
                                            ${getAutoTierBadgeHTML(r.userEmail)}
                                        </div>
                                        <div class="flex items-center gap-2">
                                            <span class="text-amber-400 font-semibold">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</span>
                                            ${(canDeleteRev || (state.currentUser && r.userEmail === state.currentUser.email)) ? `<button onclick="deleteReview('${escapeHTML(a.id)}', ${idx})" class="text-[10px] text-rose-400 hover:underline">ลบรีวิว</button>` : ''}
                                        </div>
                                    </div>
                                    <p class="text-xs text-slate-300">${escapeHTML(r.comment)}</p>
                                    <div class="text-[10px] text-slate-500">${escapeHTML(r.createdAt)}</div>
                                    ${r.reply ? `
                                        <div class="mt-2 ml-4 pl-3 border-l-2 border-amber-400/50 bg-[#0b0c18]/70 rounded-r-lg p-2.5 space-y-1">
                                            <div class="text-[10px] font-bold text-amber-300">ตอบกลับโดยผู้สร้าง (${escapeHTML(r.replyAuthor || a.authorName)}) • ${escapeHTML(r.replyAt || '')}</div>
                                            <div class="text-xs text-slate-200">${escapeHTML(r.reply)}</div>
                                        </div>` : (isAuthor || canDeleteRev ? `
                                        <form onsubmit="submitReviewReply(event, '${escapeHTML(a.id)}', ${idx})" class="mt-2 flex gap-2">
                                            <input id="reply-input-${idx}" type="text" required placeholder="ตอบกลับรีวิวนี้..." class="flex-1 bg-[#0b0c18] border border-indigo-500/25 rounded-lg px-2.5 py-1 text-[11px] text-white outline-none focus:border-amber-400">
                                            <button type="submit" class="px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-semibold">ตอบกลับ</button>
                                        </form>` : '')}
                                </div>`).join('')}
                        </div>
                    </div>

                    <!-- Report Trigger -->
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-rose-950/25 border border-rose-500/30 rounded-xl p-3.5">
                        <div class="text-xs text-rose-200">พบปัญหา บั๊ก ลิงก์เสีย หรือไฟล์ละเมิดกฎ? แจ้งพร้อมแนบรูปหลักฐานได้ทันที</div>
                        <button onclick="openReportModal('${escapeHTML(a.id)}')" class="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shrink-0">
                            <i data-lucide="flag" class="w-3.5 h-3.5"></i> แจ้งปัญหา / ละเมิดกฎ
                        </button>
                    </div>
                </div>`;
            openModal('modal-detail');
        }
        function selectReviewStar(n) {
            selectedReviewStars = n;
            document.querySelectorAll('.star-btn').forEach(btn => {
                const v = Number(btn.dataset.star);
                const icon = btn.querySelector('svg');
                if (v <= n) {
                    btn.classList.add('text-amber-400');
                    btn.classList.remove('text-slate-600');
                    if (icon) icon.classList.add('fill-amber-400');
                } else {
                    btn.classList.remove('text-amber-400');
                    btn.classList.add('text-slate-600');
                    if (icon) icon.classList.remove('fill-amber-400');
                }
            });
            document.getElementById('star-label').textContent = STAR_LABELS[n] || '';
            document.getElementById('star-label').className = 'text-xs font-semibold text-amber-400';
        }
        function submitReview(e, addonId) {
            e.preventDefault();
            if (!state.currentUser) { showToast('กรุณาเข้าสู่ระบบก่อนส่งรีวิว', 'warning'); return; }
            if (selectedReviewStars < 1 || selectedReviewStars > 5) { showToast('กรุณาคลิกเลือกคะแนนดาว 1–5 ก่อนส่ง', 'warning'); return; }
            const a = state.addons.find(x => x.id === addonId);
            if (!a) return;
            if (a.reviews.some(r => r.userEmail === state.currentUser.email)) {
                showToast('คุณได้รีวิวผลงานนี้ไปแล้ว (จำกัด 1 รีวิวต่อบัญชี)', 'warning'); return;
            }
            const comment = document.getElementById('rev-comment').value.trim();
            a.reviews.unshift({
                userEmail: state.currentUser.email,
                userName: state.currentUser.name,
                stars: selectedReviewStars,
                comment,
                createdAt: nowStr()
            });
            if (a.authorEmail !== state.currentUser.email) {
                pushNotification(a.authorEmail, `${state.currentUser.name} ได้รีวิว ${selectedReviewStars} ดาวให้กับผลงาน "${a.title}"`);
            }
            writeState(state);
            addLog(`รีวิว ${selectedReviewStars} ดาว ให้ "${a.title}"`);
            showToast('ส่งรีวิวเรียบร้อยแล้ว!', 'success');
            openDetailModal(addonId);
            renderExploreGrid();
            applyBranding();
        }
        async function deleteReview(addonId, idx) {
            const a = state.addons.find(x => x.id === addonId);
            const review = a && a.reviews[idx];
            if (!a || !review || !state.currentUser) return;
            const isOwner = review.userEmail === state.currentUser.email;
            if (!isOwner && !isModeratorOrAdmin()) {
                showToast('คุณลบได้เฉพาะรีวิวของตัวเอง', 'warning');
                return;
            }
            if (!await showConfirmModal({ title: 'ลบรีวิวนี้?', message: 'รีวิวนี้จะถูกลบออกจากผลงาน และไม่สามารถกู้คืนได้', confirmText: 'ลบรีวิว' })) return;
            const removed = a.reviews.splice(idx, 1)[0];
            writeState(state);
            addLog(`ลบรีวิวของ ${removed.userEmail} ใน "${a.title}"`);
            showToast('ลบรีวิวเรียบร้อยแล้ว', 'info');
            openDetailModal(addonId);
            renderExploreGrid();
        }
        function submitReviewReply(e, addonId, idx) {
            e.preventDefault();
            const a = state.addons.find(x => x.id === addonId);
            if (!a || !a.reviews[idx] || !state.currentUser) return;
            const text = document.getElementById(`reply-input-${idx}`)?.value.trim();
            if (!text) return;
            a.reviews[idx].reply = text;
            a.reviews[idx].replyAuthor = state.currentUser.name;
            a.reviews[idx].replyAt = nowStr();
            writeState(state);
            pushNotification(a.reviews[idx].userEmail, `${state.currentUser.name} ได้ตอบกลับรีวิวของคุณใน "${a.title}"`);
            addLog(`ตอบกลับรีวิวใน "${a.title}"`);
            showToast('ส่งคำตอบกลับรีวิวแล้ว', 'success');
            openDetailModal(addonId);
        }
        function triggerDownload(id) {
            if (!state.currentUser) {
                showToast('กรุณาเข้าสู่ระบบก่อนดาวน์โหลดไฟล์', 'warning');
                closeModal('modal-detail');
                navigate('auth');
                return;
            }
            const a = state.addons.find(x => x.id === id);
            if (!a) return;
            a.downloads += 1;
            writeState(state);
            addLog(`ดาวน์โหลด "${a.title}"`);
            showToast('กำลังเปิดลิงก์ดาวน์โหลดภายนอก...', 'success');
            window.open(a.downloadUrl, '_blank', 'noopener');
            openDetailModal(id);
            renderExploreGrid();
        }

        // ----- Report Modal (Multi-Image Evidence) -----
        function openReportModal(addonId) {
            if (!state.currentUser) { showToast('กรุณาเข้าสู่ระบบก่อนแจ้งปัญหา', 'warning'); return; }
            const a = state.addons.find(x => x.id === addonId);
            if (!a) return;
            tempReportImages = [];
            document.getElementById('rep-addon-id').value = a.id;
            document.getElementById('rep-addon-title').textContent = a.title;
            document.getElementById('rep-type').value = 'violation';
            document.getElementById('rep-message').value = '';
            document.getElementById('rep-images-input').value = '';
            document.getElementById('rep-images-preview').innerHTML = '';
            openModal('modal-report');
        }
        async function handleReportImagesSelect(e) {
            const files = Array.from(e.target.files || []).slice(0, 4);
            tempReportImages = [];
            try {
                for (let i = 0; i < files.length; i++) {
                    const data = await compressImage(files[i], 760, 0.7);
                    tempReportImages.push(await uploadImageDataUrl(data, `reports/${state.currentUser?.email || 'guest'}`, `evidence_${i + 1}`));
                }
            } catch (err) {
                console.error(err); tempReportImages = [];
                showToast('อัปโหลดรูปหลักฐานไป Firebase Storage ไม่สำเร็จ', 'error'); return;
            }
            document.getElementById('rep-images-preview').innerHTML = tempReportImages.map(src =>
                `<img src="${escapeHTML(src)}" onclick="openLightbox('${escapeHTML(src)}')" class="w-16 h-16 object-cover rounded-lg border border-indigo-500/25 cursor-zoom-in">`
            ).join('');
        }
        function submitReportFromModal(e) {
            e.preventDefault();
            if (!state.currentUser) return;
            const a = state.addons.find(x => x.id === document.getElementById('rep-addon-id').value);
            if (!a) return;
            const type = document.getElementById('rep-type').value;
            const message = document.getElementById('rep-message').value.trim();
            const newReport = {
                id: 'r' + Date.now(),
                addonId: a.id,
                addonTitle: a.title,
                authorEmail: a.authorEmail,
                reporterEmail: state.currentUser.email,
                type, message,
                evidenceImages: [...tempReportImages],
                status: 'รอดำเนินการ',
                adminNote: '',
                createdAt: nowStr()
            };
            state.reports.unshift(newReport);
            if (!writeState(state)) { state.reports.shift(); return; }
            addLog(`แจ้ง${type === 'bug' ? 'บั๊ก' : 'ละเมิดกฎ'}ใน "${a.title}" (สถานะ: รอดำเนินการ)`);
            tempReportImages = [];
            closeModal('modal-report');
            showToast('ส่งรายงานเรียบร้อยแล้ว (สถานะ: รอดำเนินการ)', 'success');
        }

        // ----- User Dashboard (Upload & Edit Addon) -----
        function switchUserTab(tab) {
            ['my_profile', 'my_addons', 'upload', 'favorites', 'tickets'].forEach(t => {
                const view = document.getElementById(`user-view-${t}`);
                const btn = document.getElementById(`utab-${t}`);
                if (view) view.classList.toggle('hidden', t !== tab);
                if (btn) btn.className = t === tab
                    ? 'utab-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white transition'
                    : 'utab-btn px-3 py-1.5 rounded-lg text-xs font-medium text-indigo-200/70 hover:text-white transition';
            });
            if (tab === 'my_profile') renderMyProfileSettings();
            renderUserDashboard();
        }

        function renderMyProfileSettings() {
            if (!state.currentUser) return;
            const u = getUserByEmail(state.currentUser.email);
            const host = document.getElementById('my-profile-settings-panel');
            if (!u || !host) return;
            const { addonCount, totalDL } = getUserStats(u.email);
            host.innerHTML = `
                <section class="relative overflow-hidden rounded-3xl border border-indigo-400/25 bg-gradient-to-br from-[#171a35] via-[#101329] to-[#0b0c18] p-5 sm:p-8">
                    <div class="absolute -right-12 -top-16 w-56 h-56 rounded-full bg-indigo-500/10 blur-3xl"></div>
                    <div class="relative flex flex-col md:flex-row md:items-center gap-5">
                        <div class="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-3xl overflow-hidden border-2 border-indigo-300/40 bg-slate-800 flex items-center justify-center text-4xl font-black text-white shadow-xl">${u.avatarUrl ? `<img src="${escapeHTML(u.avatarUrl)}" class="w-full h-full object-cover" alt="รูปโปรไฟล์">` : escapeHTML((u.name || 'U').charAt(0).toUpperCase())}</div>
                        <div class="flex-1 min-w-0"><div class="text-[11px] tracking-[.22em] uppercase text-indigo-300/70 font-bold mb-2">บัญชีผู้ใช้ / Personal profile</div><h3 class="text-2xl sm:text-3xl font-black text-white">${escapeHTML(u.name || 'สมาชิก')}</h3><div class="mt-2">${getRankBadgeHTML(u.email)}</div><p class="text-sm text-slate-300 mt-3 max-w-2xl">${escapeHTML(u.bio || 'เพิ่มคำแนะนำตัวเพื่อให้ผู้เข้าชมรู้จักคุณมากขึ้น')}</p></div>
                        <button type="button" onclick="openEditCreatorProfile()" class="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 hover:bg-amber-300 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-lg"><i data-lucide="user-round-pen" class="w-4 h-4"></i>แก้ไขโปรไฟล์</button>
                    </div>
                    <div class="relative grid grid-cols-2 sm:grid-cols-4 gap-3 mt-7"><div class="rounded-2xl bg-black/20 border border-white/5 p-4"><div class="text-xl font-black text-white">${addonCount}</div><div class="text-xs text-slate-400 mt-1">ผลงานทั้งหมด</div></div><div class="rounded-2xl bg-black/20 border border-white/5 p-4"><div class="text-xl font-black text-white">${totalDL.toLocaleString()}</div><div class="text-xs text-slate-400 mt-1">ยอดดาวน์โหลด</div></div><div class="rounded-2xl bg-black/20 border border-white/5 p-4"><div class="text-xl font-black text-white">${getCreatorFollowers(u.email)}</div><div class="text-xs text-slate-400 mt-1">ผู้ติดตาม</div></div><div class="rounded-2xl bg-black/20 border border-white/5 p-4"><div class="text-xl font-black text-white">${escapeHTML(u.joinedAt || '-')}</div><div class="text-xs text-slate-400 mt-1">วันที่เป็นสมาชิก</div></div></div>
                </section>
                <section class="rounded-3xl border border-indigo-400/20 bg-[#101329] p-5 sm:p-7"><div class="flex items-center justify-between gap-3 mb-4"><div><h4 class="font-bold text-white">ช่องทางติดต่อและ Social</h4><p class="text-xs text-slate-400 mt-1">ข้อมูลนี้จะแสดงบนหน้าโปรไฟล์สาธารณะของคุณ</p></div><button onclick="openEditCreatorProfile()" class="text-xs text-amber-300 hover:text-amber-200">แก้ไขข้อมูล</button></div><div class="flex flex-wrap gap-2">${renderCreatorSocials(u) || '<span class="text-sm text-slate-500">ยังไม่ได้เพิ่มช่องทาง Social</span>'}</div></section>`;
            refreshIcons();
        }
        async function handleCoverUpload(e) {
            const f = e.target.files?.[0];
            if (!f) return;
            tempCoverData = await compressImage(f, 800, 0.75);
            document.getElementById('up-cover-preview').innerHTML = `<img src="${escapeHTML(tempCoverData)}" class="w-32 h-20 object-cover rounded-lg border border-indigo-400/40">`;
        }
        async function handleGalleryUpload(e) {
            const files = Array.from(e.target.files || []).slice(0, 6);
            tempGalleryData = [];
            for (const f of files) tempGalleryData.push(await compressImage(f, 800, 0.72));
            document.getElementById('up-gallery-preview').innerHTML = tempGalleryData.map(src =>
                `<img src="${escapeHTML(src)}" class="w-16 h-12 object-cover rounded-lg border border-sky-500/40">`
            ).join('');
        }
        async function handleUploadAddon(e) {
            e.preventDefault();
            showLoader('กำลังเผยแพร่ผลงาน...', 350);
            const newAddon = {
                id: 'a' + Date.now(),
                title: document.getElementById('up-title').value.trim(),
                category: document.getElementById('up-category').value,
                version: document.getElementById('up-version').value,
                downloadUrl: document.getElementById('up-link').value.trim(),
                tags: parseTags(document.getElementById('up-tags').value),
                platform: document.getElementById('up-platform').value,
                youtubeUrl: document.getElementById('up-youtube').value.trim(),
                description: document.getElementById('up-desc').value.trim(),
                changelog: document.getElementById('up-changelog').value.trim(),
                coverImage: tempCoverData,
                gallery: [...tempGalleryData],
                authorEmail: state.currentUser.email,
                authorName: state.currentUser.name,
                downloads: 0,
                isAdminPick: false,
                createdAt: nowStr(),
                reviews: []
            };
            try {
                await uploadAddonMedia(newAddon);
            } catch (err) {
                console.error('[AddonHub Firebase] media upload failed', err);
                showToast('อัปโหลดรูปไป Firebase ไม่สำเร็จ จึงยังไม่เผยแพร่ผลงาน', 'error');
                return;
            }
            state.addons.unshift(newAddon);
            notifyCreatorFollowers(newAddon);
            if (!writeState(state)) { state.addons.shift(); return; }
            addLog(`อัปโหลดและเผยแพร่ "${newAddon.title}"`);
            e.target.reset();
            tempCoverData = ''; tempGalleryData = [];
            document.getElementById('up-cover-preview').innerHTML = '';
            document.getElementById('up-gallery-preview').innerHTML = '';
            showToast('เผยแพร่ผลงานขึ้นหน้าเว็บเรียบร้อยแล้ว!', 'success');
            applyBranding();
            switchUserTab('my_addons');
        }
        function openEditAddonModal(id) {
            const a = state.addons.find(x => x.id === id);
            if (!a) return;
            if (!state.currentUser || (a.authorEmail !== state.currentUser.email && !isAuthorizedAdmin())) {
                showToast('คุณไม่มีสิทธิ์แก้ไขผลงานนี้', 'error'); return;
            }
            document.getElementById('edit-addon-id').value = a.id;
            document.getElementById('edit-title').value = a.title;
            document.getElementById('edit-category').value = a.category;
            document.getElementById('edit-version').value = a.version;
            document.getElementById('edit-link').value = a.downloadUrl;
            document.getElementById('edit-tags').value = (a.tags || []).join(' ');
            document.getElementById('edit-platform').value = a.platform || 'MCPE / Bedrock';
            document.getElementById('edit-youtube').value = a.youtubeUrl || '';
            document.getElementById('edit-desc').value = a.description || '';
            document.getElementById('edit-changelog').value = a.changelog || '';
            openModal('modal-edit-addon');
        }
        function handleSaveEditAddon(e) {
            e.preventDefault();
            const id = document.getElementById('edit-addon-id').value;
            const a = state.addons.find(x => x.id === id);
            if (!a) return;
            a.title = document.getElementById('edit-title').value.trim();
            a.category = document.getElementById('edit-category').value;
            a.version = document.getElementById('edit-version').value;
            a.downloadUrl = document.getElementById('edit-link').value.trim();
            a.tags = parseTags(document.getElementById('edit-tags').value);
            a.platform = document.getElementById('edit-platform').value;
            a.youtubeUrl = document.getElementById('edit-youtube').value.trim();
            a.description = document.getElementById('edit-desc').value.trim();
            a.changelog = document.getElementById('edit-changelog').value.trim();
            a.createdAt = nowStr();
            writeState(state);
            addLog(`แก้ไขผลงาน "${a.title}"`);
            closeModal('modal-edit-addon');
            showToast('บันทึกการแก้ไขผลงานเรียบร้อยแล้ว! (ยอดดาวน์โหลดและรีวิวคงเดิม)', 'success');
            if (!document.getElementById('page-dashboard').classList.contains('hidden')) renderUserDashboard();
            if (!document.getElementById('page-admin').classList.contains('hidden')) renderAdminDashboard();
            renderExploreGrid();
        }
        async function deleteAddon(id) {
            const a = state.addons.find(x => x.id === id);
            if (!a) return;
            try {
                await deleteAddonCloudFiles(id);
            } catch (err) {
                console.error('[AddonHub Firebase] storage cleanup failed', err);
                showToast('ลบไฟล์บน Firebase Storage ไม่สำเร็จ ยังเก็บข้อมูลผลงานไว้เพื่อป้องกันข้อมูลสูญหาย', 'error');
                return;
            }
            state.addons = state.addons.filter(x => x.id !== id);
            addLog(`ลบผลงาน "${a.title}"`);
            addLog(`ลบไฟล์ Firebase Storage ของผลงาน "${a.title}" แล้ว (เก็บประวัติการลบไว้)`);
            writeState(state);
            showToast('ลบผลงานและไฟล์ที่เกี่ยวข้องแล้ว โดยเก็บประวัติการลบไว้', 'info');
            if (!document.getElementById('page-dashboard').classList.contains('hidden')) renderUserDashboard();
            if (!document.getElementById('page-admin').classList.contains('hidden')) renderAdminDashboard();
        }
        function renderUserDashboard() {
            const u = state.users.find(x => x.email === state.currentUser.email);
            if (!u) return;
            const myAddons = state.addons.filter(a => a.authorEmail === u.email);
            const totalDL = myAddons.reduce((s, a) => s + a.downloads, 0);
            const allRevs = myAddons.flatMap(a => a.reviews);
            const avg = allRevs.length ? (allRevs.reduce((s, r) => s + r.stars, 0) / allRevs.length).toFixed(1) : '0.0';
            const myTickets = state.reports.filter(r => r.authorEmail === u.email);

            document.getElementById('user-welcome-sub').innerHTML = `
                <span>${escapeHTML(u.name)} (${escapeHTML(u.email)})</span>
                ${getRankBadgeHTML(u.email)}
                <span class="text-slate-400">• เข้าสู่ระบบแล้ว ${u.loginCount || 1} ครั้ง</span>
            `;

            document.getElementById('user-kpi-grid').innerHTML = [
                ['ยอดดาวน์โหลดรวม', totalDL.toLocaleString(), 'sky'],
                ['ผลงานที่ลง', myAddons.length, 'indigo'],
                ['คะแนนรีวิวเฉลี่ย', `★ ${avg}`, 'amber'],
                ['คอมเมนต์ทั้งหมด', allRevs.length, 'purple'],
                ['ปัญหาที่แจ้งเข้ามา', myTickets.length, 'rose']
            ].map(([lbl, val, col]) => `
                <div class="studio-panel rounded-xl p-3.5">
                    <div class="text-[11px] text-indigo-200/70">${lbl}</div>
                    <div class="text-xl font-bold text-${col}-400 mt-1">${val}</div>
                </div>`).join('');

            // Creator Tier progress system removed; account role is shown as one badge.
            const tierCard = document.getElementById('user-tier-card');
            if (tierCard) tierCard.remove();

            // Render User's 5 Latest Login Logs
            const myLoginLogs = (state.loginLogs || [])
                .filter(l => l.email && l.email.toLowerCase() === u.email.toLowerCase())
                .slice(0, 5);
            document.getElementById('user-login-history-card').innerHTML = `
                <div class="flex items-center justify-between gap-2">
                    <h3 class="text-sm font-bold text-white flex items-center gap-2">
                        <i data-lucide="history" class="w-4 h-4 text-sky-400"></i> ประวัติการเข้าสู่ระบบล่าสุดของฉัน
                    </h3>
                    <span class="text-[11px] text-indigo-200/70">ทั้งหมด ${(state.loginLogs || []).filter(l => l.email && l.email.toLowerCase() === u.email.toLowerCase()).length} รายการ</span>
                </div>
                ${myLoginLogs.length === 0
                    ? `<div class="text-xs text-slate-400 py-2">ยังไม่มีประวัติการเข้าสู่ระบบที่บันทึกไว้</div>`
                    : `<div class="grid sm:grid-cols-2 lg:grid-cols-5 gap-2">
                        ${myLoginLogs.map(l => {
                            const isGoogle = l.provider === 'google';
                            return `
                                <div class="bg-[#0b0c18]/80 border border-indigo-500/20 rounded-xl p-3 space-y-1.5">
                                    <div class="flex items-center justify-between gap-1">
                                        <span class="px-2 py-0.5 rounded-md text-[10px] font-semibold border ${isGoogle ? 'bg-white/10 text-sky-300 border-sky-400/35' : 'bg-indigo-500/15 text-indigo-200 border-indigo-400/30'}">
                                            ${isGoogle ? 'Google' : 'Email'}
                                        </span>
                                        <span class="text-[10px] text-emerald-400 font-semibold">● ${escapeHTML(l.status || 'สำเร็จ')}</span>
                                    </div>
                                    <div class="text-[11px] text-slate-300 font-mono">${escapeHTML(l.time)}</div>
                                </div>`;
                        }).join('')}
                    </div>`
                }
            `;

            document.getElementById('user-view-my_addons').innerHTML = myAddons.length === 0
                ? '<div class="studio-panel rounded-2xl p-10 text-center text-indigo-200/60 text-sm">คุณยังไม่มีผลงาน กดแท็บ "+ ลงงานใหม่" เพื่อเผยแพร่ได้เลย</div>'
                : myAddons.map(a => `
                    <div class="studio-panel rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                            <div class="font-bold text-white text-sm">${escapeHTML(a.title)}</div>
                            <div class="text-xs text-indigo-200/70 mt-0.5">${escapeHTML(a.category)} • ${escapeHTML(a.version)} • ดาวน์โหลด ${a.downloads.toLocaleString()} • ★ ${getAvgRating(a).toFixed(1)}</div>
                        </div>
                        <div class="flex flex-wrap gap-2">
                            <button onclick="openDetailModal('${escapeHTML(a.id)}')" class="px-3 py-1.5 rounded-lg bg-[#0b0c18] border border-indigo-500/25 text-xs text-slate-200 hover:text-white">ดูหน้างาน</button>
                            <button onclick="openEditAddonModal('${escapeHTML(a.id)}')" class="px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/35 text-xs text-amber-300 hover:bg-amber-500/25">แก้ไข</button>
                            <button onclick="deleteAddon('${escapeHTML(a.id)}')" class="px-3 py-1.5 rounded-lg bg-rose-500/15 border border-rose-500/30 text-xs text-rose-300">ลบ</button>
                        </div>
                    </div>`).join('');

            const favAddons = state.addons.filter(a => (u.favorites || []).includes(a.id));
            document.getElementById('user-view-favorites').innerHTML = favAddons.length === 0
                ? '<div class="col-span-full studio-panel rounded-2xl p-10 text-center text-indigo-200/60 text-sm">ยังไม่มีรายการที่บันทึกไว้</div>'
                : favAddons.map(buildAddonCard).join('');

            document.getElementById('user-view-tickets').innerHTML = myTickets.length === 0
                ? '<div class="studio-panel rounded-2xl p-10 text-center text-indigo-200/60 text-sm">ไม่มีปัญหาแจ้งเข้ามาในผลงานของคุณ</div>'
                : myTickets.map(t => `
                    <div class="studio-panel rounded-xl p-4 space-y-2.5">
                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div>
                                <div class="text-xs text-amber-300 font-semibold">${escapeHTML(t.addonTitle)}</div>
                                <div class="text-sm text-white mt-0.5">${escapeHTML(t.message)}</div>
                                <div class="text-[11px] text-slate-500">ผู้แจ้ง: ${escapeHTML(t.reporterEmail)} • ${escapeHTML(t.createdAt)}</div>
                            </div>
                            <select onchange="updateReportStatus('${escapeHTML(t.id)}', this.value)" class="bg-[#0b0c18] border border-indigo-500/25 rounded-lg px-3 py-1.5 text-xs text-white outline-none">
                                ${['รอดำเนินการ', 'กำลังตรวจสอบ/จัดการ', 'แก้ไขเสร็จแล้ว'].map(s => `<option value="${s}" ${t.status === s ? 'selected' : ''}>${s}</option>`).join('')}
                            </select>
                        </div>
                        ${(t.evidenceImages && t.evidenceImages.length > 0) ? `<div class="flex flex-wrap gap-2">${t.evidenceImages.map(src => `<img src="${escapeHTML(src)}" onclick="openLightbox('${escapeHTML(src)}')" class="w-20 h-16 object-cover rounded-lg border border-indigo-500/25 cursor-zoom-in">`).join('')}</div>` : ''}
                        ${t.adminNote ? `<div class="text-xs bg-amber-500/10 border border-amber-500/30 text-amber-200 rounded-lg px-3 py-2"><strong>หมายเหตุแอดมิน:</strong> ${escapeHTML(t.adminNote)}</div>` : ''}
                    </div>`).join('');
            refreshIcons();
        }

        // ----- Community Announcements -----
        function renderCommunityAnnouncements() {
            const host = document.getElementById('community-announcements');
            if (!host) return;
            const items = (state.announcements || []).filter(x => x && x.published !== false)
                .slice().sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
            host.innerHTML = items.length ? items.map(a => `
                <article data-announcement-id="${escapeHTML(a.id)}" class="bg-[#0b0c18] border border-indigo-500/20 rounded-2xl overflow-hidden">
                    ${a.image ? `<img src="${escapeHTML(a.image)}" alt="" class="w-full max-h-56 object-cover cursor-zoom-in" onclick="openLightbox('${escapeHTML(a.image)}')">` : ''}
                    <div class="p-4 space-y-2">
                        <div class="flex flex-wrap items-center gap-2">
                            <span class="text-[10px] px-2 py-1 rounded-lg bg-amber-400/15 border border-amber-400/30 text-amber-300">${escapeHTML(a.category || 'ข่าวสาร')}</span>
                            <span class="text-[10px] text-slate-500">${escapeHTML(a.createdAt || '')}</span>
                        </div>
                        <h3 class="font-bold text-white">${escapeHTML(a.title || '')}</h3>
                        <p class="text-xs text-slate-300 whitespace-pre-line leading-relaxed">${escapeHTML(a.body || '')}</p>
                        ${a.link ? `<a href="${escapeHTML(a.link)}" target="_blank" rel="noopener noreferrer" class="inline-flex text-xs text-sky-300 hover:underline">อ่านเพิ่มเติม ↗</a>` : ''}
                        <div class="text-[10px] text-slate-500">ประกาศโดย ${escapeHTML(a.authorName || 'Admin')}</div>
                    </div>
                </article>`).join('') : '<div class="md:col-span-2 text-xs text-slate-400 py-5 text-center">ยังไม่มีประกาศจากทีมงาน</div>';
            refreshIcons();
        }
        function renderAdminAnnouncements() {
            const host = document.getElementById('admin-announcements-list');
            if (!host) return;
            const items = (state.announcements || []).slice().sort((a,b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
            host.innerHTML = items.length ? items.map(a => `
                <div class="flex flex-wrap items-center justify-between gap-3 bg-[#0b0c18] border border-indigo-500/20 rounded-xl p-3">
                    <div class="min-w-0 flex-1"><div class="text-xs font-semibold text-white">${escapeHTML(a.title || '')}</div>
                    <div class="text-[10px] text-slate-400">${escapeHTML(a.category || '')} · ${a.published === false ? 'แบบร่าง' : 'เผยแพร่แล้ว'}</div></div>
                    <div class="flex gap-2">
                        <button onclick="editAnnouncement('${escapeHTML(a.id)}')" class="text-xs text-sky-300">แก้ไข</button>
                        <button onclick="toggleAnnouncementPublish('${escapeHTML(a.id)}')" class="text-xs text-amber-300">${a.published === false ? 'เผยแพร่' : 'ซ่อน'}</button>
                        <button onclick="deleteAnnouncement('${escapeHTML(a.id)}')" class="text-xs text-rose-300">ลบ</button>
                    </div>
                </div>`).join('') : '<div class="text-xs text-slate-400">ยังไม่มีประกาศ</div>';
        }
        let announcementClockStarted = false;
        function startAnnouncementPreviewClock() {
            if (announcementClockStarted) return;
            announcementClockStarted = true;
            updateAnnouncementPreview();
            setInterval(() => {
                const time = document.getElementById('announcement-preview-time');
                if (time) time.textContent = `เวลาไทย · ${thaiNowDisplay()}`;
            }, 1000);
        }
        function updateAnnouncementPreview() {
            const get = id => document.getElementById(id);
            const title = get('announcement-title')?.value.trim() || '';
            const body = get('announcement-body')?.value.trim() || '';
            const category = get('announcement-category')?.value || 'ประกาศสำคัญ';
            const link = get('announcement-link')?.value.trim() || '';
            if (get('announcement-preview-title')) get('announcement-preview-title').textContent = title || 'หัวข้อประกาศจะแสดงที่นี่';
            if (get('announcement-preview-body')) get('announcement-preview-body').textContent = body || 'รายละเอียดประกาศจะแสดงที่นี่';
            if (get('announcement-preview-category')) get('announcement-preview-category').textContent = category;
            if (get('announcement-preview-time')) get('announcement-preview-time').textContent = `เวลาไทย · ${thaiNowDisplay()}`;
            if (get('announcement-preview-author')) get('announcement-preview-author').textContent = state.currentUser?.name || 'Admin';
            const linkEl = get('announcement-preview-link');
            if (linkEl) {
                linkEl.classList.toggle('hidden', !/^https?:\/\//i.test(link));
                if (/^https?:\/\//i.test(link)) linkEl.href = link;
            }
        }
        function previewAnnouncementFile(input) {
            const file = input?.files?.[0];
            if (!file) return;
            if (!file.type.startsWith('image/')) { showToast('กรุณาเลือกไฟล์รูปภาพ', 'warning'); input.value = ''; return; }
            if (file.size > 3 * 1024 * 1024) { showToast('รูปภาพต้องมีขนาดไม่เกิน 3 MB', 'warning'); input.value = ''; return; }
            const reader = new FileReader();
            reader.onload = () => {
                const wrap = document.getElementById('announcement-preview-image-wrap');
                const img = document.getElementById('announcement-preview-image');
                if (img && wrap) { img.src = reader.result; wrap.classList.remove('hidden'); wrap.classList.add('flex'); }
            };
            reader.readAsDataURL(file);
        }
        function setAnnouncementPreviewImage(src) {
            const wrap = document.getElementById('announcement-preview-image-wrap');
            const img = document.getElementById('announcement-preview-image');
            if (img && wrap) {
                if (src) { img.src = src; wrap.classList.remove('hidden'); wrap.classList.add('flex'); }
                else { img.removeAttribute('src'); wrap.classList.add('hidden'); wrap.classList.remove('flex'); }
            }
        }

        async function saveAnnouncement() {
            if (!isAuthorizedAdmin()) return;
            const title = document.getElementById('announcement-title')?.value.trim();
            const body = document.getElementById('announcement-body')?.value.trim();
            if (!title || !body) { showToast('กรุณากรอกหัวข้อและรายละเอียดประกาศ', 'warning'); return; }
            const id = document.getElementById('announcement-edit-id')?.value || `ann_${Date.now()}`;
            const existing = (state.announcements || []).find(x => x.id === id);
            let image = existing?.image || '';
            const file = document.getElementById('announcement-image')?.files?.[0];
            if (file) {
                if (file.size > 3 * 1024 * 1024) { showToast('รูปภาพต้องมีขนาดไม่เกิน 3 MB', 'warning'); return; }
                const imageData = await compressImage(file, 1200, 0.78);
                image = await uploadImageDataUrl(imageData, `announcements/${id}`, 'announcement');
            }
            if (!Array.isArray(state.announcements)) state.announcements = [];
            const item = { id, title, body, image,
                category: document.getElementById('announcement-category').value,
                link: document.getElementById('announcement-link').value.trim(),
                published: true, authorName: state.currentUser?.name || 'Admin',
                authorEmail: state.currentUser?.email || '',
                createdAt: existing?.createdAt || nowStr(), updatedAt: nowStr() };
            if (existing) {
                Object.assign(existing, item);
                // Keep existing notice history; only new announcements broadcast a new notice.
            } else {
                state.announcements.unshift(item);
                // Broadcast a notification to every registered account. Firebase realtime sync
                // delivers the bell badge and toast to users who are currently online.
                const announcementNotice = `ประกาศใหม่จาก Admin: ${title}`;
                const noticeTime = nowStr();
                (state.users || []).forEach(user => {
                    const email = (user.email || '').toLowerCase();
                    if (!email) return;
                    state.notifications.unshift({
                        id: `announcement_${id}_${email.replace(/[^a-z0-9]/gi, '_')}`,
                        userEmail: email, type: 'ประกาศ Admin', kind: 'announcement',
                        message: announcementNotice, read: false, createdAt: noticeTime, announcementId: id
                    });
                });
            }
            writeState(state); addLog(`${existing ? 'แก้ไข' : 'สร้าง'}ประกาศ "${title}"`);
            resetAnnouncementForm(); renderAdminAnnouncements(); renderCommunityAnnouncements(); updateAnnouncementPreview();
            showToast('บันทึกประกาศเรียบร้อยแล้ว', 'success');
        }
        function editAnnouncement(id) {
            if (!isAuthorizedAdmin()) return;
            const a = (state.announcements || []).find(x => x.id === id); if (!a) return;
            document.getElementById('announcement-edit-id').value = a.id;
            document.getElementById('announcement-title').value = a.title || '';
            document.getElementById('announcement-category').value = a.category || 'ข่าวสาร';
            document.getElementById('announcement-body').value = a.body || '';
            document.getElementById('announcement-link').value = a.link || '';
            switchAdminTab('announcements');
        }
        function resetAnnouncementForm() {
            ['announcement-edit-id','announcement-title','announcement-body','announcement-link'].forEach(id => {
                const el = document.getElementById(id); if (el) el.value = '';
            });
            const cat = document.getElementById('announcement-category'); if (cat) cat.value = 'ประกาศสำคัญ';
            const file = document.getElementById('announcement-image'); if (file) file.value = '';
            setAnnouncementPreviewImage('');
            updateAnnouncementPreview();
        }
        function toggleAnnouncementPublish(id) {
            if (!isAuthorizedAdmin()) return;
            const a = (state.announcements || []).find(x => x.id === id); if (!a) return;
            a.published = a.published === false; a.updatedAt = nowStr();
            if (a.published === false) {
                state.notifications = (state.notifications || []).filter(n => !(n.kind === 'announcement' && n.announcementId === id));
            }
            writeState(state); renderAdminAnnouncements(); renderCommunityAnnouncements();
        }
        async function deleteAnnouncement(id) {
            if (!isAuthorizedAdmin()) return;
            const a = (state.announcements || []).find(x => x.id === id); if (!a) return;
            if (!await showConfirmModal({ title: 'ลบประกาศนี้?', message: `คุณกำลังลบประกาศ “${a.title}” รายการนี้จะหายจากหน้าชุมชน`, confirmText: 'ลบประกาศ' })) return;
            state.announcements = state.announcements.filter(x => x.id !== id);
            state.notifications = (state.notifications || []).filter(n => !(n.kind === 'announcement' && (n.announcementId === id || n.id.startsWith(`notice_${id}_`))));
            writeState(state); addLog(`ลบประกาศ "${a.title}"`);
            renderAdminAnnouncements(); renderCommunityAnnouncements(); showToast('ลบประกาศแล้ว', 'info');
        }

        // ----- Admin Firebase Web Configuration -----
        function renderAdminFirebaseSettings() {
            if (!isAuthorizedAdmin()) return;
            const cfg = window.ADDONHUB_FIREBASE_CONFIG || {};
            const fields = ['apiKey','authDomain','databaseURL','projectId','storageBucket','messagingSenderId','appId'];
            fields.forEach(key => { const input = document.getElementById(`admin-firebase-${key}`); if (input) input.value = cfg[key] || ''; });
            const status = document.getElementById('admin-firebase-status');
            if (status) status.textContent = addonHubDb ? 'เชื่อมต่อ Firebase แล้วในหน้านี้' : 'ยังไม่ได้เชื่อมต่อ หรือยังไม่ได้บันทึกการตั้งค่า';
            const tbody = document.getElementById('admin-followers-tbody');
            if (tbody) tbody.innerHTML = (state.users || []).map(u => `<tr class="border-b border-indigo-500/10"><td class="py-2.5 text-white">${escapeHTML(u.name || 'สมาชิก')}</td><td class="py-2.5 text-amber-300 font-bold">${getCreatorFollowers(u.email).toLocaleString()}</td><td class="py-2.5 text-slate-300">${escapeHTML(u.email || '')}</td><td class="py-2.5">${getAccountRole(u.email).th}</td></tr>`).join('');
        }
        function saveAdminFirebaseSettings(event) {
            if (event) event.preventDefault();
            if (!isAuthorizedAdmin()) { showToast('ไม่มีสิทธิ์ตั้งค่า Firebase', 'error'); return; }
            const config = {};
            ['apiKey','authDomain','databaseURL','projectId','storageBucket','messagingSenderId','appId'].forEach(key => {
                config[key] = String(document.getElementById(`admin-firebase-${key}`)?.value || '').trim();
            });
            if (!config.apiKey || !config.projectId || config.projectId.includes('YOUR_')) { showToast('กรุณากรอก Firebase API Key และ Project ID ให้ถูกต้อง', 'warning'); return; }
            if (!config.authDomain || !config.databaseURL || !config.appId) { showToast('กรุณากรอกค่า Firebase Web Config ให้ครบ', 'warning'); return; }
            try {
                localStorage.setItem('addonhub_firebase_web_config', JSON.stringify(config));
                showToast('บันทึกค่า Firebase แล้ว กำลังโหลดระบบใหม่เพื่อเชื่อมต่อ', 'success');
                setTimeout(() => window.location.reload(), 700);
            } catch (err) { console.error(err); showToast('บันทึกการตั้งค่าไม่สำเร็จ', 'error'); }
        }
        function clearAdminFirebaseSettings() {
            if (!isAuthorizedAdmin()) return;
            localStorage.removeItem('addonhub_firebase_web_config');
            showToast('ลบการตั้งค่า Firebase ในเบราว์เซอร์นี้แล้ว กำลังโหลดใหม่', 'info');
            setTimeout(() => window.location.reload(), 700);
        }

        // ----- Admin Dashboard -----
        function switchAdminTab(tab) {
            ['overview', 'addons', 'users', 'reviews', 'reports', 'announcements', 'cms', 'logs', 'firebase'].forEach(t => {
                document.getElementById(`admin-view-${t}`).classList.toggle('hidden', t !== tab);
                const btn = document.getElementById(`atab-${t}`);
                btn.className = t === tab
                    ? 'atab-btn px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-400 text-slate-950 transition'
                    : 'atab-btn px-3 py-1.5 rounded-lg text-xs font-medium text-indigo-200/70 hover:text-white transition';
            });
            renderAdminDashboard();
            if (tab === 'announcements') { renderAdminAnnouncements(); startAnnouncementPreviewClock(); }
            if (tab === 'firebase') renderAdminFirebaseSettings();
        }
        function toggleAdminPick(id) {
            const a = state.addons.find(x => x.id === id);
            if (!a) return;
            a.isAdminPick = !a.isAdminPick;
            writeState(state);
            addLog(`${a.isAdminPick ? 'ปักหมุด' : 'ถอนหมุด'}แนะนำ: "${a.title}"`);
            renderAdminDashboard();
        }
        function updateUserRank(email, newRank) {
            if (!isAuthorizedAdmin() || email === ADMIN_EMAIL) return;
            const u = state.users.find(x => x.email === email);
            if (!u) return;
            u.rank = newRank;
            if (state.currentUser && state.currentUser.email === email) state.currentUser.rank = newRank;
            writeState(state);
            const rInfo = ROLE_RANKS[newRank] || ROLE_RANKS.member;
            addLog(`เปลี่ยนยศของ ${email} เป็น "${rInfo.th} (${rInfo.label})"`);
            pushNotification(email, `แอดมินได้ปรับยศของคุณเป็น "${rInfo.icon ? rInfo.icon + ' ' : ''}${rInfo.th}"`);
            showToast(`อัปเดตยศของ ${u.name} เป็น ${rInfo.th} แล้ว`, 'success');
            renderAdminDashboard();
            applyBranding();
        }
        function toggleBanUser(email) {
            if (email === ADMIN_EMAIL) return;
            const u = state.users.find(x => x.email === email);
            if (!u) return;
            u.banned = !u.banned;
            writeState(state);
            addLog(`${u.banned ? 'ระงับบัญชี' : 'ปลดแบนบัญชี'} ${email}`);
            renderAdminDashboard();
        }
        function updateReportStatus(id, status) {
            const r = state.reports.find(x => x.id === id);
            if (!r) return;
            r.status = status;
            pushNotification(r.reporterEmail, `สถานะรายงาน "${r.addonTitle}" ของคุณถูกเปลี่ยนเป็น "${status}"`);
            writeState(state);
            addLog(`เปลี่ยนสถานะรายงาน "${r.addonTitle}" เป็น "${status}"`);
            showToast(`อัปเดตสถานะเป็น "${status}" แล้ว`, 'success');
            if (!document.getElementById('page-admin').classList.contains('hidden')) renderAdminDashboard();
            if (!document.getElementById('page-dashboard').classList.contains('hidden')) renderUserDashboard();
            applyBranding();
        }
        function saveAdminReportNote(id) {
            const r = state.reports.find(x => x.id === id);
            const inp = document.getElementById(`admin-note-${id}`);
            if (!r || !inp) return;
            r.adminNote = inp.value.trim();
            writeState(state);
            addLog(`บันทึกหมายเหตุแอดมินในรายงาน "${r.addonTitle}"`);
            showToast('บันทึกหมายเหตุเรียบร้อยแล้ว', 'success');
            renderAdminDashboard();
        }

        // ----- Backup & Restore (Export / Import JSON) -----
        function exportBackupJSON() {
            if (!isAuthorizedAdmin()) return;
            const dataStr = JSON.stringify(state, null, 2);
            const blob = new Blob([dataStr], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            const dateTag = new Date().toISOString().slice(0, 10);
            a.href = url;
            a.download = `addonhub-th-backup-${dateTag}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            addLog('สำรองข้อมูลทั้งเว็บเป็นไฟล์ JSON');
            showToast('ดาวน์โหลดไฟล์สำรองข้อมูลเรียบร้อยแล้ว!', 'success');
        }
        function importBackupJSON(e) {
            if (!isAuthorizedAdmin()) return;
            const file = e.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (ev) => {
                try {
                    const parsed = JSON.parse(ev.target.result);
                    if (!parsed || !Array.isArray(parsed.addons) || !Array.isArray(parsed.users)) {
                        showToast('รูปแบบไฟล์ JSON ไม่ถูกต้อง', 'error');
                        return;
                    }
                    state = parsed;
                    if (!Array.isArray(state.notifications)) state.notifications = [];
                    if (!Array.isArray(state.loginLogs)) state.loginLogs = JSON.parse(JSON.stringify(DEFAULT_STATE.loginLogs));
                    if (!state.settings) state.settings = JSON.parse(JSON.stringify(DEFAULT_STATE.settings));
                    if (!Array.isArray(state.settings.teamMembers)) state.settings.teamMembers = JSON.parse(JSON.stringify(DEFAULT_TEAM_MEMBERS));
                    writeState(state);
                    applyBranding();
                    renderExploreGrid();
                    renderAdminDashboard();
                    addLog('กู้คืนข้อมูลทั้งเว็บจากไฟล์ JSON');
                    showToast('กู้คืนข้อมูลทั้งหมดเรียบร้อยแล้ว!', 'success');
                } catch (err) {
                    showToast('ไม่สามารถอ่านไฟล์ JSON ได้', 'error');
                }
            };
            reader.readAsText(file);
            e.target.value = '';
        }

        // ----- CMS Handlers -----
        async function handleHeroBgUpload(e) {
            const f = e.target.files?.[0];
            if (!f) return;
            state.settings.heroBgDataUrl = await uploadImageDataUrl(await compressImage(f, 1280, 0.78), 'cms/hero', 'heroBgDataUrl');
            if (!writeState(state)) return;
            applyBranding();
            renderAdminDashboard();
            addLog('อัปโหลดรูปพื้นหลัง Hero Banner ใหม่');
            showToast('เปลี่ยนรูปพื้นหลัง Hero เรียบร้อยแล้ว!', 'success');
        }
        function resetHeroBg() {
            state.settings.heroBgDataUrl = '';
            writeState(state);
            applyBranding();
            renderAdminDashboard();
            showToast('รีเซ็ตรูปพื้นหลังกลับเป็นฉากกลางคืนเริ่มต้นแล้ว', 'info');
        }
        async function handleLoadingIconUpload(e) {
            if (!isAuthorizedAdmin()) return;
            const file = e.target.files?.[0];
            if (!file) return;
            if (!file.type.startsWith('image/')) { showToast('กรุณาเลือกไฟล์รูปภาพ', 'warning'); e.target.value = ''; return; }
            if (file.size > 5 * 1024 * 1024) { showToast('รูปไอคอนต้องมีขนาดไม่เกิน 5 MB', 'warning'); e.target.value = ''; return; }
            try {
                state.settings.loadingIconDataUrl = await uploadImageDataUrl(await compressImage(file, 256, 0.86), 'cms/loading-icon', 'loadingIconDataUrl');
                if (!writeState(state)) return;
                document.getElementById('cms-loading-icon-preview').innerHTML = `<img src="${escapeHTML(state.settings.loadingIconDataUrl)}" class="w-full h-full object-contain p-1" alt="Loading icon">`;
                applyLoadingBranding(); addLog('เปลี่ยนไอคอนหน้า Loading');
                showToast('เปลี่ยนไอคอนหน้า Loading แล้ว', 'success');
            } catch (err) { showToast('ไม่สามารถอ่านรูปไอคอนได้', 'error'); }
        }
        function resetLoadingSettings() {
            if (!isAuthorizedAdmin()) return;
            state.settings.loadingText = DEFAULT_STATE.settings.loadingText;
            state.settings.loadingIconDataUrl = '';
            state.settings.loadingDurationMs = DEFAULT_STATE.settings.loadingDurationMs;
            state.settings.navigationCooldownMs = DEFAULT_STATE.settings.navigationCooldownMs;
            writeState(state); applyLoadingBranding(); renderAdminDashboard();
            showToast('รีเซ็ตการตั้งค่าหน้า Loading แล้ว', 'success');
        }
        function previewLoadingSettings() {
            if (!isAuthorizedAdmin()) return;
            const st = state.settings;
            st.loadingText = document.getElementById('cms-loading-text').value.trim() || 'กำลังเตรียม AddonHub TH...';
            st.loadingDurationMs = Math.max(500, Math.min(5000, Number(document.getElementById('cms-loading-duration').value) || 1200));
            st.navigationCooldownMs = Math.max(0, Math.min(5000, Number(document.getElementById('cms-navigation-cooldown').value) || 0));
            applyLoadingBranding(); showLoader(st.loadingText, st.loadingDurationMs);
        }

        async function handleLogoUpload(e) {
            const f = e.target.files?.[0];
            if (!f) return;
            state.settings.logoDataUrl = await uploadImageDataUrl(await compressImage(f, 256, 0.85), 'cms/logo', 'logoDataUrl');
            if (!writeState(state)) return;
            applyBranding();
            renderAdminDashboard();
            addLog('อัปโหลดโลโก้เว็บไซต์ใหม่');
            showToast('เปลี่ยนโลโก้เว็บไซต์เรียบร้อยแล้ว', 'success');
        }
        function resetSiteLogo() {
            state.settings.logoDataUrl = '';
            writeState(state);
            applyBranding();
            renderAdminDashboard();
            showToast('รีเซ็ตโลโก้กลับเป็นค่าเริ่มต้นแล้ว', 'info');
        }
        function saveSiteCMS() {
            const st = state.settings;
            st.siteTitle = document.getElementById('cms-site-title').value.trim() || 'AddonHub TH';
            st.siteSubtitle = document.getElementById('cms-site-subtitle').value.trim();
            st.announcement = document.getElementById('cms-announcement').value.trim();
            st.loadingText = document.getElementById('cms-loading-text').value.trim() || 'กำลังเตรียม AddonHub TH...';
            st.loadingDurationMs = Math.max(500, Math.min(5000, Number(document.getElementById('cms-loading-duration').value) || 1200));
            st.navigationCooldownMs = Math.max(0, Math.min(5000, Number(document.getElementById('cms-navigation-cooldown').value) || 0));
            st.heroCornerLabel = document.getElementById('cms-hero-corner').value;
            st.heroGreeting = document.getElementById('cms-hero-greeting').value;
            st.heroYear = document.getElementById('cms-hero-year').value;
            st.heroHeadline = document.getElementById('cms-hero-headline').value;
            st.heroDescription = document.getElementById('cms-hero-desc').value;
            st.heroTagline = document.getElementById('cms-hero-tagline').value;
            st.heroCopyright = document.getElementById('cms-hero-copyright').value;
            // Discord CMS
            st.discordServerName = document.getElementById('cms-discord-name').value.trim() || 'AddonHub TH Community';
            st.discordContactTag = document.getElementById('cms-discord-tag').value.trim() || '@AddonHubTH';
            st.discordInviteUrl = document.getElementById('cms-discord-url').value.trim() || 'https://discord.gg/addonhubth';
            st.discordInviteDesc = document.getElementById('cms-discord-desc').value.trim();
            writeState(state);
            applyBranding();
            applyLoadingBranding();
            addLog('บันทึกการตั้งค่า UI, หน้า Loading และ Discord (CMS)');
            showToast('อัปเดต UI และ Discord หน้าเว็บทันทีเรียบร้อยแล้ว', 'success');
        }
        function addSubCategory() {
            const val = document.getElementById('cms-new-cat').value.trim();
            if (!val || state.settings.subCategories.includes(val)) return;
            state.settings.subCategories.push(val);
            document.getElementById('cms-new-cat').value = '';
            writeState(state); applyBranding(); renderAdminDashboard();
            addLog(`เพิ่มหมวดหมู่ย่อย "${val}"`);
        }
        function removeSubCategory(val) {
            state.settings.subCategories = state.settings.subCategories.filter(c => c !== val);
            writeState(state); applyBranding(); renderAdminDashboard();
            addLog(`ลบหมวดหมู่ย่อย "${val}"`);
        }
        function addVersionOption() {
            const val = document.getElementById('cms-new-ver').value.trim();
            if (!val || state.settings.versions.includes(val)) return;
            state.settings.versions.push(val);
            document.getElementById('cms-new-ver').value = '';
            writeState(state); applyBranding(); renderAdminDashboard();
            addLog(`เพิ่มตัวเลือกเวอร์ชัน "${val}"`);
        }
        function removeVersionOption(val) {
            if (val === 'ทุกเวอร์ชัน') return;
            state.settings.versions = state.settings.versions.filter(v => v !== val);
            writeState(state); applyBranding(); renderAdminDashboard();
            addLog(`ลบตัวเลือกเวอร์ชัน "${val}"`);
        }
        function switchAdminLogSubTab(subTab) {
            activeAdminLogTab = subTab;
            const auditBtn = document.getElementById('alog-tab-audit');
            const loginBtn = document.getElementById('alog-tab-login');
            const auditView = document.getElementById('admin-subview-audit');
            const loginView = document.getElementById('admin-subview-login');
            if (!auditBtn || !loginBtn || !auditView || !loginView) return;

            auditBtn.className = subTab === 'audit'
                ? 'px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white transition flex items-center gap-1.5'
                : 'px-3.5 py-1.5 rounded-lg text-xs font-medium text-indigo-200/70 hover:text-white transition flex items-center gap-1.5';
            loginBtn.className = subTab === 'login'
                ? 'px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-400 text-slate-950 transition flex items-center gap-1.5'
                : 'px-3.5 py-1.5 rounded-lg text-xs font-medium text-indigo-200/70 hover:text-white transition flex items-center gap-1.5';

            auditView.classList.toggle('hidden', subTab !== 'audit');
            loginView.classList.toggle('hidden', subTab !== 'login');

            const countEl = document.getElementById('admin-logs-count');
            if (countEl) {
                countEl.textContent = subTab === 'audit'
                    ? `กิจกรรมทั้งหมด ${state.logs.length} รายการ`
                    : `บันทึกเข้าสู่ระบบ ${(state.loginLogs || []).length} รายการ (สูงสุด 200 ล่าสุด)`;
            }
            if (subTab === 'login') renderAdminLoginLogs();
            refreshIcons();
        }
        function renderAdminLoginLogs() {
            const tbody = document.getElementById('admin-login-logs-tbody');
            if (!tbody) return;
            const q = (document.getElementById('admin-login-log-search')?.value || '').trim().toLowerCase();
            const logs = (state.loginLogs || []).filter(l => {
                if (!q) return true;
                return (l.name || '').toLowerCase().includes(q) || (l.email || '').toLowerCase().includes(q);
            });
            const countEl = document.getElementById('admin-logs-count');
            if (countEl && activeAdminLogTab === 'login') {
                countEl.textContent = `แสดง ${logs.length} จาก ${(state.loginLogs || []).length} รายการ`;
            }
            tbody.innerHTML = logs.length === 0
                ? `<tr><td colspan="5" class="py-8 text-center text-slate-400">ไม่พบบันทึกการเข้าสู่ระบบ</td></tr>`
                : logs.map(l => {
                    const isGoogle = l.provider === 'google';
                    const rankKey = l.email && l.email.toLowerCase() === ADMIN_EMAIL ? 'admin' : (l.rank || 'member');
                    const r = ROLE_RANKS[rankKey] || ROLE_RANKS.member;
                    return `
                        <tr class="hover:bg-[#0b0c18]/60">
                            <td class="py-3 text-slate-300 font-mono whitespace-nowrap">${escapeHTML(l.time)}</td>
                            <td class="py-3">
                                <div class="font-medium text-white">${escapeHTML(l.name)}</div>
                                <div class="text-[11px] text-slate-500">${escapeHTML(l.email)}</div>
                            </td>
                            <td class="py-3">
                                <span class="inline-flex items-center px-1.5 py-0.5 rounded-md border text-[10px] font-semibold whitespace-nowrap ${r.cls}">
                                    ${escapeHTML((r.icon ? r.icon + ' ' : '') + r.label)}
                                </span>
                            </td>
                            <td class="py-3 text-center">
                                <span class="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold border ${isGoogle ? 'bg-white/10 text-sky-300 border-sky-400/35' : 'bg-indigo-500/15 text-indigo-200 border-indigo-400/30'}">
                                    ${isGoogle ? 'Google' : 'Email'}
                                </span>
                            </td>
                            <td class="py-3 text-right">
                                <span class="px-2 py-0.5 rounded-md text-[10px] border bg-emerald-500/15 text-emerald-300 border-emerald-500/30 font-semibold">
                                    ${escapeHTML(l.status || 'สำเร็จ')}
                                </span>
                            </td>
                        </tr>`;
                }).join('');
        }
        function clearLoginLogs() {
            if (!isAuthorizedAdmin()) return;
            state.loginLogs = [];
            writeState(state);
            addLog('ล้างประวัติการเข้าสู่ระบบ (Login Logs) ทั้งหมด');
            showToast('ล้างประวัติการเข้าสู่ระบบเรียบร้อยแล้ว', 'info');
            renderAdminLoginLogs();
            switchAdminLogSubTab('login');
        }
        function resetDemoData() {
            localStorage.removeItem(STORAGE_KEY);
            location.reload();
        }
        function renderAdminDashboard() {
            if (!isAuthorizedAdmin()) return;
            const totalLogins = state.users.reduce((s, u) => s + (u.loginCount || 0), 0);
            const totalDL = state.addons.reduce((s, a) => s + a.downloads, 0);
            const allRevs = state.addons.flatMap(a => a.reviews.map(r => ({ ...r, addonTitle: a.title })));
            const avgSite = allRevs.length ? (allRevs.reduce((s, r) => s + r.stars, 0) / allRevs.length).toFixed(1) : '0.0';
            const pendingReps = state.reports.filter(r => r.status !== 'แก้ไขเสร็จแล้ว').length;

            document.getElementById('admin-kpi-grid').innerHTML = [
                ['ผู้ใช้ทั้งหมด', state.users.length, 'sky'],
                ['จำนวนครั้งเข้าสู่ระบบ', totalLogins, 'indigo'],
                ['ยอดดาวน์โหลดทั้งเว็บ', totalDL.toLocaleString(), 'emerald'],
                ['คะแนนรีวิวเฉลี่ย', `★ ${avgSite}`, 'amber'],
                ['รายงานที่ยังไม่เสร็จ', pendingReps, 'rose']
            ].map(([lbl, val, col]) => `
                <div class="studio-panel rounded-xl p-4">
                    <div class="text-[11px] text-indigo-200/70">${lbl}</div>
                    <div class="text-2xl font-bold text-${col}-400 mt-1">${val}</div>
                </div>`).join('');

            const maxDL = Math.max(1, ...state.settings.subCategories.map(c =>
                state.addons.filter(a => a.category === c).reduce((s, a) => s + a.downloads, 0)
            ));
            document.getElementById('admin-cat-chart').innerHTML = state.settings.subCategories.map(c => {
                const sum = state.addons.filter(a => a.category === c).reduce((s, a) => s + a.downloads, 0);
                const pct = Math.round((sum / maxDL) * 100);
                return `
                    <div class="space-y-1">
                        <div class="flex justify-between text-xs"><span class="text-slate-300">${escapeHTML(c)}</span><span class="text-amber-300 font-semibold">${sum.toLocaleString()}</span></div>
                        <div class="w-full h-2.5 bg-[#0b0c18] rounded-full overflow-hidden"><div class="h-full bg-gradient-to-r from-indigo-500 to-amber-400 rounded-full" style="width:${pct}%"></div></div>
                    </div>`;
            }).join('');

            const top5 = [...state.addons].sort((a, b) => b.downloads - a.downloads).slice(0, 5);
            document.getElementById('admin-top5-list').innerHTML = top5.map((a, i) => `
                <div class="flex items-center justify-between bg-[#0b0c18] border border-indigo-500/20 rounded-xl px-3.5 py-2.5 text-xs">
                    <div class="flex items-center gap-2.5 min-w-0">
                        <span class="w-6 h-6 rounded-lg bg-amber-400/20 text-amber-300 font-bold flex items-center justify-center shrink-0">${i + 1}</span>
                        <span class="text-white font-medium truncate">${escapeHTML(a.title)}</span>
                    </div>
                    <span class="text-sky-400 font-semibold shrink-0 ml-2">${a.downloads.toLocaleString()}</span>
                </div>`).join('');

            document.getElementById('admin-addons-tbody').innerHTML = state.addons.map(a => `
                <tr class="hover:bg-[#0b0c18]/60">
                    <td class="py-3 font-medium text-white">${escapeHTML(a.title)}</td>
                    <td class="py-3 text-indigo-200/70">${escapeHTML(a.category)} / ${escapeHTML(a.version)}</td>
                    <td class="py-3 text-slate-300"><div class="flex flex-wrap items-center gap-1.5"><span>${escapeHTML(a.authorName)}</span> ${getRankBadgeHTML(a.authorEmail, true)}</div></td>
                    <td class="py-3 text-right text-sky-400 font-semibold">${a.downloads.toLocaleString()}</td>
                    <td class="py-3 text-right text-amber-400">★ ${getAvgRating(a).toFixed(1)} (${a.reviews.length})</td>
                    <td class="py-3 text-center">
                        <button onclick="toggleAdminPick('${escapeHTML(a.id)}')" class="px-2.5 py-1 rounded-lg text-[11px] font-medium border ${a.isAdminPick ? 'bg-amber-400 text-slate-950 border-amber-300' : 'bg-[#0b0c18] text-slate-400 border-indigo-500/25'}">
                            ${a.isAdminPick ? '⭐ ปักหมุดแล้ว' : 'ปักหมุด'}
                        </button>
                    </td>
                    <td class="py-3 text-right space-x-1 whitespace-nowrap">
                        <button onclick="openDetailModal('${escapeHTML(a.id)}')" class="px-2.5 py-1 rounded-lg bg-[#0b0c18] border border-indigo-500/25 text-slate-200">ดู</button>
                        <button onclick="openEditAddonModal('${escapeHTML(a.id)}')" class="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-400/35 text-amber-300">แก้</button>
                        <button onclick="deleteAddon('${escapeHTML(a.id)}')" class="px-2.5 py-1 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300">ลบ</button>
                    </td>
                </tr>`).join('');

            // Users Table with Role Rank Dropdown
            document.getElementById('admin-users-tbody').innerHTML = state.users.map(u => {
                const { addonCount, totalDL: udl } = getUserStats(u.email);
                const isRootAdmin = u.email === ADMIN_EMAIL;
                return `
                    <tr class="hover:bg-[#0b0c18]/60">
                        <td class="py-3"><div class="font-medium text-white">${escapeHTML(u.name)}</div><div class="text-[11px] text-slate-500">${escapeHTML(u.email)}</div></td>
                        <td class="py-3">${getAutoTierBadgeHTML(u.email)}</td>
                        <td class="py-3">
                            ${isRootAdmin
                                ? getRankBadgeHTML(u.email)
                                : `<select onchange="updateUserRank('${escapeHTML(u.email).replace(/'/g, "\\'")}', this.value)" class="bg-[#0b0c18] border border-indigo-500/30 rounded-lg px-2 py-1 text-xs text-white outline-none focus:border-amber-400">
                                    <option value="member" ${u.rank === 'member' ? 'selected' : ''}>สมาชิกทั่วไป (Member)</option>
                                    <option value="verified" ${u.rank === 'verified' ? 'selected' : ''}>✔ นักสร้างยืนยันตัวตน (Verified)</option>
                                    <option value="mod" ${u.rank === 'mod' ? 'selected' : ''}>🛡 ทีมงานตรวจสอบ (Moderator)</option>
                                </select>`
                            }
                        </td>
                        <td class="py-3 text-right text-sky-400">${u.loginCount || 0}</td>
                        <td class="py-3 text-right text-slate-200">${addonCount}</td>
                        <td class="py-3 text-right text-emerald-400 font-semibold">${udl.toLocaleString()}</td>
                        <td class="py-3 text-center">
                            <span class="px-2 py-0.5 rounded-md text-[10px] border ${u.banned ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'}">
                                ${u.banned ? 'BANNED' : 'ACTIVE'}
                            </span>
                        </td>
                        <td class="py-3 text-right">
                            ${isRootAdmin ? '<span class="text-slate-600">-</span>' : `<button onclick="toggleBanUser('${escapeHTML(u.email).replace(/'/g, "\\'")}')" class="px-2.5 py-1 rounded-lg text-[11px] border ${u.banned ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' : 'bg-rose-500/15 text-rose-300 border-rose-500/30'}">${u.banned ? 'ปลดแบน' : 'แบน'}</button>`}
                        </td>
                    </tr>`;
            }).join('');

            document.getElementById('admin-reviews-feed').innerHTML = allRevs.length === 0
                ? '<div class="text-sm text-slate-500 text-center py-6">ยังไม่มีรีวิวในระบบ</div>'
                : allRevs.map(r => `
                    <div class="bg-[#0b0c18] border border-indigo-500/20 rounded-xl p-3.5 space-y-1">
                        <div class="flex items-center justify-between text-xs">
                            <span class="font-semibold text-amber-300">${escapeHTML(r.addonTitle)}</span>
                            <span class="text-amber-400 font-semibold">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</span>
                        </div>
                        <p class="text-xs text-slate-200">${escapeHTML(r.comment)}</p>
                        <div class="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                            <span>โดย ${escapeHTML(r.userName)} (${escapeHTML(r.userEmail)})</span>
                            ${getRankBadgeHTML(r.userEmail, true)}
                            <span>• ${escapeHTML(r.createdAt)}</span>
                        </div>
                    </div>`).join('');

            const statusCls = s => s === 'แก้ไขเสร็จแล้ว'
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                : s === 'กำลังตรวจสอบ/จัดการ'
                ? 'bg-sky-500/20 text-sky-300 border-sky-500/40'
                : 'bg-amber-500/20 text-amber-300 border-amber-500/40';
            document.getElementById('admin-reports-summary').textContent = `ทั้งหมด ${state.reports.length} เคส • รอดำเนินการ ${state.reports.filter(r => r.status === 'รอดำเนินการ').length}`;
            document.getElementById('admin-reports-list').innerHTML = state.reports.length === 0
                ? '<div class="text-sm text-slate-500 text-center py-6">ยังไม่มีรายงานปัญหา</div>'
                : state.reports.map(r => `
                    <div class="bg-[#0b0c18] border border-indigo-500/20 rounded-xl p-4 space-y-3">
                        <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                            <div class="space-y-1">
                                <div class="flex flex-wrap items-center gap-2">
                                    <span class="px-2 py-0.5 rounded-md text-[11px] border font-medium ${statusCls(r.status)}">${escapeHTML(r.status)}</span>
                                    <span class="text-xs text-slate-400">[${r.type === 'bug' ? 'แจ้งบั๊ก' : 'ละเมิดกฎ'}]</span>
                                    <span class="text-white font-bold text-sm">${escapeHTML(r.addonTitle)}</span>
                                </div>
                                <p class="text-xs text-slate-200 pt-1">${escapeHTML(r.message)}</p>
                                <div class="text-[11px] text-slate-500">ผู้แจ้ง: ${escapeHTML(r.reporterEmail)} • ${escapeHTML(r.createdAt)}</div>
                            </div>
                            <select onchange="updateReportStatus('${escapeHTML(r.id)}', this.value)" class="bg-[#13152a] border border-indigo-500/25 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-amber-400 shrink-0">
                                ${['รอดำเนินการ', 'กำลังตรวจสอบ/จัดการ', 'แก้ไขเสร็จแล้ว'].map(s => `<option value="${s}" ${r.status === s ? 'selected' : ''}>${s}</option>`).join('')}
                            </select>
                        </div>
                        ${(r.evidenceImages && r.evidenceImages.length > 0) ? `
                            <div class="flex flex-wrap gap-2">${r.evidenceImages.map(src => `<img src="${escapeHTML(src)}" onclick="openLightbox('${escapeHTML(src)}')" class="w-24 h-16 object-cover rounded-lg border border-indigo-500/25 cursor-zoom-in">`).join('')}</div>` : ''}
                        <div class="pt-2 border-t border-indigo-500/20 flex flex-col sm:flex-row gap-2">
                            <input id="admin-note-${escapeHTML(r.id)}" type="text" value="${escapeHTML(r.adminNote || '')}" placeholder="เขียนหมายเหตุหรือคำตอบกลับจากแอดมิน..." class="flex-1 bg-[#13152a] border border-indigo-500/25 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-amber-400">
                            <button onclick="saveAdminReportNote('${escapeHTML(r.id)}')" class="px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-semibold text-xs shrink-0">บันทึกหมายเหตุ</button>
                        </div>
                    </div>`).join('');

            const st = state.settings;
            document.getElementById('cms-site-title').value = st.siteTitle;
            document.getElementById('cms-site-subtitle').value = st.siteSubtitle;
            document.getElementById('cms-announcement').value = st.announcement;
            document.getElementById('cms-loading-text').value = st.loadingText || 'กำลังเตรียม AddonHub TH...';
            document.getElementById('cms-loading-duration').value = st.loadingDurationMs || 1200;
            document.getElementById('cms-navigation-cooldown').value = st.navigationCooldownMs ?? 900;
            document.getElementById('cms-hero-corner').value = st.heroCornerLabel;
            document.getElementById('cms-hero-greeting').value = st.heroGreeting;
            document.getElementById('cms-hero-year').value = st.heroYear;
            document.getElementById('cms-hero-headline').value = st.heroHeadline;
            document.getElementById('cms-hero-desc').value = st.heroDescription;
            document.getElementById('cms-hero-tagline').value = st.heroTagline;
            document.getElementById('cms-hero-copyright').value = st.heroCopyright;
            // Populate Discord CMS inputs
            document.getElementById('cms-discord-name').value = st.discordServerName || '';
            document.getElementById('cms-discord-tag').value = st.discordContactTag || '';
            document.getElementById('cms-discord-url').value = st.discordInviteUrl || '';
            document.getElementById('cms-discord-desc').value = st.discordInviteDesc || '';
            document.getElementById('cms-hero-preview').innerHTML = st.heroBgDataUrl
                ? `<img src="${escapeHTML(st.heroBgDataUrl)}" class="w-full h-full object-cover">`
                : `<span>ฉากกลางคืนเริ่มต้น (Night Studio Default)</span>`;
            document.getElementById('cms-loading-icon-preview').innerHTML = st.loadingIconDataUrl ? `<img src="${escapeHTML(st.loadingIconDataUrl)}" class="w-full h-full object-contain p-1" alt="Loading icon">` : `<i data-lucide="box" class="w-6 h-6 text-amber-300"></i>`;
            document.getElementById('cms-logo-preview').innerHTML = st.logoDataUrl
                ? `<img src="${escapeHTML(st.logoDataUrl)}" class="w-full h-full object-cover">`
                : `<i data-lucide="box" class="w-6 h-6 text-amber-300"></i>`;
            document.getElementById('cms-cat-list').innerHTML = st.subCategories.map(c => `
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0b0c18] border border-indigo-500/25 text-xs text-slate-200">
                    ${escapeHTML(c)} <button onclick="removeSubCategory('${escapeHTML(c).replace(/'/g, "\\'")}')" class="text-rose-400 hover:text-rose-300">×</button>
                </span>`).join('');
            document.getElementById('cms-ver-list').innerHTML = st.versions.map(v => `
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0b0c18] border border-indigo-500/25 text-xs text-slate-200">
                    ${escapeHTML(v)} ${v !== 'ทุกเวอร์ชัน' ? `<button onclick="removeVersionOption('${escapeHTML(v).replace(/'/g, "\\'")}')" class="text-rose-400 hover:text-rose-300">×</button>` : ''}
                </span>`).join('');

            document.getElementById('admin-logs-list').innerHTML = state.logs.map(l => `
                <div class="bg-[#0b0c18] border border-indigo-500/20 rounded-xl px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                    <span class="text-slate-200"><strong class="text-sky-400">${escapeHTML(l.actor)}</strong> — ${escapeHTML(l.action)}</span>
                    <span class="text-[11px] text-slate-500 shrink-0">${escapeHTML(l.time)}</span>
                </div>`).join('');
            switchAdminLogSubTab(activeAdminLogTab);
            refreshIcons();
        }

        // ----- Boot -----
        window.onload = function () {
            applySavedTheme();
            applyBranding();
            applyLoadingBranding();
            setAuthMode('login');
            setMainCategory('all');
            renderSubCategoryPills();
            renderExploreGrid();
            renderTopCreators();
            renderRecentlyViewed();
            // เปิดหน้าตาม URL ปัจจุบัน ทำให้รีเฟรชแล้วไม่เด้งกลับหน้า Explore
            const initialPage = getPageFromUrl();
            navigate(initialPage, true);

            // รองรับปุ่มย้อนกลับ/ไปข้างหน้าของ Browser
            window.addEventListener('popstate', () => {
                navigate(getPageFromUrl(), true);
            });

            // Support opening shared URL directly via ?id=...
            const params = new URLSearchParams(window.location.search);
            const sharedId = params.get('id');
            if (sharedId && state.addons.some(a => a.id === sharedId)) {
                setTimeout(() => openDetailModal(sharedId), 450);
            }

            // Close modals on Escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    ['modal-lightbox', 'modal-report', 'modal-edit-addon', 'modal-detail', 'modal-google-login', 'modal-creator-profile'].forEach(closeModal);
                    toggleNotifDropdown(false);
                }
            });

            // Close notification dropdown when clicking outside
            document.addEventListener('click', (e) => {
                const dropdown = document.getElementById('notif-dropdown');
                if (!dropdown || dropdown.classList.contains('hidden')) return;
                const bellBtn = e.target.closest('button[title="การแจ้งเตือน"]');
                if (!dropdown.contains(e.target) && !bellBtn) {
                    toggleNotifDropdown(false);
                }
            });

            showLoader('กำลังเข้าสู่ AddonHub TH...', 400);
            refreshIcons();
            if (initAddonHubFirebase()) loadFirebaseState();
        };
