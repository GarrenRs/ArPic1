# منصة Codexx - مكتبة التناقضات النفسية العربية

## نظرة عامة
منصة عربية فريدة لاستكشاف التناقضات النفسية الداخلية مع اختبارات تفاعلية وتحليلات معمقة. تحتوي المنصة على 90 تناقضًا نفسيًا موزعة على 6 فئات رئيسية.

## التقنيات المستخدمة

### Frontend
- **React 18** مع **Wouter** للتوجيه
- **Tailwind CSS** مع نظام ألوان ذهبي-داكن مخصص (#A67C00 على #0B0B0B)
- **Shadcn UI** للمكونات الجاهزة
- **TanStack Query (React Query)** لإدارة البيانات
- **خط Cairo** من Google Fonts لدعم RTL الكامل
- **React Hook Form** مع **Zod** للتحقق من المدخلات
- دعم RTL كامل (dir="rtl") للغة العربية

### Backend
- **Express.js** (Node.js)
- **PostgreSQL** قاعدة بيانات رئيسية
- **Drizzle ORM** لإدارة قاعدة البيانات
- **bcrypt** لتشفير كلمات المرور
- **Replit Auth** لتسجيل دخول المدير فقط
- نظام تسجيل مخصص للمستخدمين العاديين

## هيكل قاعدة البيانات

### الجداول الرئيسية
- **users**: المستخدمون العاديون (تسجيل مخصص)
- **admins**: المديرون (Replit Auth فقط)
- **categories**: 6 فئات (self, love, society, work, existential, spiritual)
- **paradoxes**: 90 تناقض نفسي
- **micro_tests**: الاختبارات التفاعلية (4-6 أسئلة لكل تناقض)
- **user_results**: نتائج اختبارات المستخدمين
- **user_progress**: تتبع تقدم المستخدمين في التمارين
- **sessions**: جلسات Replit Auth

## الميزات الرئيسية

### للمستخدمين
1. **الصفحة الرئيسية**: Hero section مع شبكة 90 بطاقة تناقض
2. **صفحة التناقض التفصيلية**: 7 أقسام (Hero, Narrative, Psych Breakdown, Transformation Map, Micro Test, Resources, Related)
3. **نظام الاختبارات التفاعلية**: اختبارات من 4-6 أسئلة مع نتائج فورية
4. **لوحة المستخدم**: تتبع التناقضات المكتشفة، التمارين المكتملة، النقاط المكتسبة
5. **صفحات الفئات**: عرض التناقضات حسب الفئة مع فلترة (الأشهر، الجديد، الكثافة)
6. **نظام النقاط والـGamification**: تحفيز المستخدمين على إكمال التمارين

### للمديرين
- تسجيل دخول آمن عبر Replit Auth
- إدارة المحتوى (CRUD للتناقضات)
- إدارة الفئات
- مراجعة وتحرير الاختبارات
- تحليلات المستخدمين

## البنية المعمارية

### Frontend Structure
```
client/src/
├── components/       # المكونات القابلة لإعادة الاستخدام
│   ├── ui/          # Shadcn UI components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── ParadoxCard.tsx
│   └── CategoryIcon.tsx
├── pages/           # صفحات التطبيق
│   ├── Home.tsx
│   ├── ParadoxDetail.tsx
│   ├── Category.tsx
│   ├── Dashboard.tsx
│   ├── About.tsx
│   ├── Blog.tsx
│   ├── auth/
│   │   ├── Login.tsx
│   │   └── Register.tsx
│   └── admin/
│       └── AdminLogin.tsx
├── hooks/           # Custom React hooks
├── lib/             # Utilities
└── App.tsx          # التوجيه الرئيسي
```

### Backend Structure
```
server/
├── index.ts         # نقطة الدخول
├── routes.ts        # API endpoints
├── storage.ts       # طبقة البيانات (DatabaseStorage)
├── db.ts            # إعداد Drizzle
└── replitAuth.ts    # إعداد Replit Auth (للمدير فقط)
```

### Shared
```
shared/
└── schema.ts        # نماذج البيانات المشتركة، Zod schemas، TypeScript types
```

## نظام الألوان

### الألوان الأساسية
- **الخلفية**: `#0B0B0B` (أسود مطفي)
- **اللون الذهبي الأساسي**: `#A67C00` (HSL: 43 100% 33%)
- **النص الفاتح**: HSL: 34 15% 92%
- **النص الثانوي**: HSL: 34 8% 62%

### التفاعلات
- **Elevation على Hover**: rgba(166, 124, 0, .08)
- **Elevation على Active**: rgba(166, 124, 0, .15)
- الحدود الذهبية على العناصر المهمة
- إطارات ذهبية عريضة (4px) على Hero images

## نظام التوجيه (Routes)

### مسارات عامة
- `/` - الصفحة الرئيسية
- `/paradox/:slug` - صفحة التناقض التفصيلية
- `/category/:slug` - صفحة الفئة
- `/about` - عن المشروع
- `/blog` - المدونة التحليلية

### مسارات المستخدم
- `/auth/register` - تسجيل حساب جديد
- `/auth/login` - تسجيل الدخول
- `/dashboard` - لوحة المستخدم

### مسارات المدير
- `/admin/login` - دخول المدير (Replit Auth)
- `/admin` - لوحة إدارة المحتوى (CMS)

## نظام الأمان

### للمستخدمين العاديين
- تشفير كلمات المرور بـbcrypt
- JWT tokens للجلسات
- HttpOnly cookies
- CSRF protection
- Input validation بـZod
- Rate limiting على API endpoints

### للمديرين
- Replit Auth فقط (OAuth مع Google, GitHub, Apple)
- Session management عبر PostgreSQL
- الصلاحيات محددة في جدول admins

## التطوير المحلي

### متطلبات البداية
```bash
npm install
npm run db:push        # إعداد قاعدة البيانات
npm run dev            # تشغيل التطبيق
```

### المتغيرات البيئية المطلوبة
- `DATABASE_URL` - رابط قاعدة البيانات PostgreSQL
- `SESSION_SECRET` - سر الجلسات
- `REPL_ID` - معرف Repl (للـReplit Auth)
- `ISSUER_URL` - رابط Replit Auth (افتراضي: https://replit.com/oidc)

## المراحل القادمة (Next Phase)

### Phase 2: Backend Implementation ✓ (قيد التنفيذ)
- إعداد server/db.ts
- تحديث server/storage.ts لاستخدام DatabaseStorage
- تنفيذ جميع API endpoints
- إضافة Replit Auth للمدير
- تشفير كلمات المرور
- حماية أمنية شاملة

### Phase 3: Integration & Testing
- ربط Frontend بـBackend
- تنفيذ React Query mutations/queries
- اختبار تدفقات المستخدم الأساسية
- التحسينات النهائية

### Future Enhancements (بعد MVP)
- نظام الرسائل البريدية (Welcome Flow, Newsletter)
- قسم المدونة التحليلية
- نظام التعليقات والمجتمع
- نظام الاشتراك Premium
- تحسينات SEO (JSON-LD, Open Graph)
- دعم اللغة الإنجليزية (LTR)

## ملاحظات التصميم

### المبادئ الأساسية
- **عربي كامل** مع RTL حصرياً (dir="rtl")
- **خط Cairo**: Bold للعناوين، Regular للنصوص
- **تصميم Dark Mode فقط**: خلفية سوداء مع ذهبي
- **إطارات ذهبية** حول العناصر المهمة
- **تباعد مريح**: Tailwind units (4, 8, 12, 16, 24)
- **Responsive Design**: Mobile-first approach

### العناصر المرئية
- Hero sections بإطارات ذهبية عريضة (4px)
- بطاقات مع حدود ذهبية رفيعة (1px) تصبح 2px على hover
- أيقونات مخصصة لكل فئة بالذهبي
- Gradients دقيقة للعمق
- Animations خفيفة وغير مشتتة

## الوصول للتطبيق
- التطبيق يعمل على المنفذ 5000
- Frontend و Backend على نفس المنفذ (Vite proxy)
- Workflow: `npm run dev` يشغل كل شيء

---

**آخر تحديث**: نوفمبر 15، 2025

## إعداد Replit Environment ✓ (مكتمل)
- ✓ npm dependencies مثبتة
- ✓ PostgreSQL database متصلة ومُهيأة
- ✓ Database schema تم إنشاؤها عبر `npm run db:push`
- ✓ Auto-seeding للبيانات الأولية في development mode
- ✓ Workflow مُعَدّ (npm run dev على المنفذ 5000)
- ✓ Vite dev server يعمل مع proxy config صحيح (host: 0.0.0.0, allowedHosts: true)
- ✓ Deployment config مُعَدّ (autoscale مع npm run build/start)
- ✓ .gitignore تم إضافته

## الحالة الحالية

### Phase 1: Frontend & Schema ✓ (مكتمل)
- ✓ إعداد Vite و React مع دعم RTL كامل
- ✓ جميع الصفحات الرئيسية (Home, ParadoxDetail, Category, Dashboard, About, Blog)
- ✓ نظام التوجيه كامل مع wouter
- ✓ إعداد قاعدة البيانات PostgreSQL
- ✓ Workflow و Deployment مُعَدَّان

### Phase 2: Backend & Admin System ✓ (مكتمل بالكامل)
- ✓ Replit Auth integration للمديرين (OAuth مع Google, GitHub, Apple)
- ✓ نظام sessions مع PostgreSQL store (createTableIfMissing: true)
- ✓ Admin API endpoints محمية بـisAdminAuthenticated:
  - GET /api/admin/me - بيانات المدير
  - GET /api/admin/stats - إحصائيات النظام
  - GET /api/admin/paradoxes - جميع التناقضات
  - POST/PUT/DELETE /api/admin/paradoxes - CRUD كامل للتناقضات
  - GET /api/admin/categories - جميع الفئات
  - POST/PUT/DELETE /api/admin/categories - CRUD كامل للفئات
  - GET /api/admin/users - جميع المستخدمين (sanitized - بدون password hashes)
- ✓ لوحة المدير الكاملة (AdminDashboard):
  - **التناقضات Tab**: عرض، إضافة، تعديل، حذف - CRUD كامل
  - **الفئات Tab**: عرض، إضافة، تعديل، حذف - CRUD كامل
  - **المستخدمون Tab**: جدول مستخدمين كامل
  - **التحليلات Tab**: إحصائيات مفصلة (إجمالي التناقضات، الفئات، المستخدمين، المشاهدات)
  - Dialog components مع form state management (useEffect)
  - Error handling كامل مع toast notifications
  - تصميم RTL مع golden-dark theme
- ✓ جميع storage methods: CRUD كامل للتناقضات والفئات
- ✓ إصلاح session config للـdev environment (secure: false في dev)
- ✓ Support لـHTTP/HTTPS في callback URLs
- ✓ SESSION_SECRET fallback للتطوير
- ✓ تأمين GET /api/admin/users لمنع تسريب password hashes (explicit field whitelisting)

### التالي: Phase 3 (إضافة البيانات وملء المحتوى)
- إضافة الـ90 تناقض نفسي
- ملء الفئات الـ6
- إنشاء الاختبارات التفاعلية (micro tests)
- ربط Frontend بـBackend APIs بالكامل
- إضافة نظام المستخدمين العاديين (تسجيل/دخول بـbcrypt)
