# Femora

Femora is an Arabic pregnancy companion built with Next.js. The frontend keeps
its existing pages and visual design, and uses the Femora backend for account
registration, login, pregnancy tracking, and weekly content.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.local` and set the values you need:
   - `NEXT_PUBLIC_API_URL` selects the backend origin (defaults to the hosted
     Femora backend).
   - `NEXT_PUBLIC_GOOGLE_CLIENT_ID` enables Google sign-in.
   - `GEMINI_API_KEY` enables AI advice. Keep this server-side; do not rename it
     with a `NEXT_PUBLIC_` prefix.
   - `NEXT_PUBLIC_ANDROID_APK_URL` sets the downloadable Android APK URL.
3. Start the frontend with `npm run dev`.

The backend must be running and configured with its MongoDB connection and JWT
environment variables, including `GOOGLE_CLIENT_ID` (the same OAuth client ID
used by the frontend) for Google sign-in. New accounts are created through the
backend; admin access is determined by the account's `role` in the database.

## Main frontend structure

- `app/components/auth/` contains authentication state and login/signup UI.
- `app/components/admin/` contains the pregnancy-week editor.
- `app/components/dashboard/` contains the dashboard cards and pregnancy
  calculation helpers.
- `app/components/home/` contains the Android download card.
- `app/components/journey/` contains the week selector, navigation links, and
  week grouping helpers.
- `app/components/layout/` contains the shared header and mobile navigation.
- `app/components/ui/` contains shared loading, error, and reveal components.
- `app/lib/api/` separates request transport, configuration, errors, types, and
  auth, pregnancy, week, and child-growth endpoint functions.
- `app/dashboard/` and `app/panel/` contain pregnancy tracking and admin pages;
  admins can edit pregnancy weeks.
- `app/journey/` displays weekly pregnancy content from the backend, while
  `app/child-journey/` displays growth stages from the backend.

The Express API is in `../femora-backend/`, with endpoint mappings in
`routes/`, request handlers in `controllers/`, and MongoDB schemas in `models/`.

## دليل المشروع المبسط

### التشغيل والتحقق

- التشغيل المحلي: `npm run dev`
- فحص الكود: `npm run lint`
- بناء نسخة الإنتاج: `npm run build`
- تشغيل نسخة مبنية: `npm run start`

### أماكن تعديل الميزات الأساسية

- `app/components/auth/` يحتوي على مزود الجلسة ونماذج التسجيل والدخول.
- `app/components/dashboard/` يحتوي على لوحة الحمل، حاسبة التاريخ، ونصيحة الأسبوع.
- `app/components/journey/` يحتوي على اختيار وعرض أسابيع الحمل.
- `app/components/child-journey/` يحتوي على مراحل نمو الطفل واختيارات العمر.
- `app/components/admin/` يحتوي على واجهات تعديل أسابيع الحمل ومراحل النمو.
- `app/lib/api/` يحتوي على عنوان الخادم، المصادقة، أنواع البيانات، الطلبات، ومعالجة الأخطاء.
- `app/lib/api/growth.ts` يجلب مراحل النمو والأبناء عبر `/growth/:id/children`، بينما `GrowthStageSelector` يعرض التجميع القادم من `timeGroup`.
- `app/layout.tsx` يحتوي على الإعداد العام للخطوط، رأس الصفحة، الشريط السفلي، ومزود المصادقة.

### كيف تعمل الجلسة

عند فتح التطبيق، يبحث `app/components/auth/AuthProvider.tsx` عن رمز الدخول المحفوظ تحت اسم
`femora.auth.token` في المتصفح. إذا لم يوجد رمز، تكون حالة المستخدم غير مسجل دخول. إذا وجد رمز،
يرسل مزود المصادقة طلبًا إلى `/api/v1/me` لاستعادة بيانات المستخدم.

يتابع `app/lib/api/client.ts` إضافة رمز الدخول كـ `Authorization: Bearer` إلى الطلبات التي تحتاجه.
إذا رجع الخادم `401` عند استعادة الجلسة، يحذف المزود الرمز ويعتبر المستخدم غير مسجل دخول.
بعد تسجيل الدخول أو إنشاء الحساب أو تسجيل الدخول بجوجل، يحفظ المزود الرمز وبيانات المستخدم في الحالة
المحلية، ثم تنتقل الصفحات المحمية إلى واجهاتها المناسبة.

التحقق داخل واجهة الواجهة الأمامية لا يحل محل حماية الخادم. صلاحيات لوحة الإدارة تعتمد أيضًا على
التحقق والبيانات التي يرجعها الخادم.
