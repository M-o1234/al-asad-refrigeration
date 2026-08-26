# الأسد لتبريد وتجميد | Al Asad Refrigeration & Freezing

الموقع الرسمي لشركة **الأسد لتبريد وتجميد** - كفر الدوار، مصر.  
موقع إلكتروني احترافي ثنائي اللغة (عربي RTL / إنجليزي LTR) متكامل لتقديم خدمات التبريد، التجميد، تركيب السندوتش بانل، وتجهيز غرف التبريد والتجميد.

---

## 📁 هيكل المشروع | Project Structure

```text
al-asad-refrigeration/
├── index.html                   # الملف الرئيسي بالخطوط العربية والإنجليزية وتكوينات SEO
├── vite.config.js               # إعدادات Vite وأدوات التجميع
├── package.json                 # الاعتمادات وأوامر التشغيل والبناء
├── README.md                    # دليل الاستخدام والتطوير والرفع
├── public/
│   ├── favicon.svg
│   ├── robots.txt               # إعدادات محركات البحث
│   ├── sitemap.xml              # خريطة الموقع لمحركات البحث
│   └── images/                  # الصور عالية الجودة
│       ├── hero_cold_room.png
│       ├── sandwich_panel_project.png
│       ├── freezing_room_project.png
│       └── refrigeration_system_maintenance.png
└── src/
    ├── App.vue                  # الهيكل الأساسي للتطبيق
    ├── main.js                  # نقطة الانطلاق وتفعيل Vue Router
    ├── config/
    │   └── whatsapp.js          # إعدادات رقم الواتساب وعنوان الشركة
    ├── data/
    │   ├── translations.js      # قاموس الترجمة الكامل (عربي + إنجليزي)
    │   └── projects.js          # بيانات معرض المشاريع والخدمات
    ├── composables/
    │   └── useLanguage.js       # إدارة اللغة والاتجاه (RTL / LTR)
    ├── router/
    │   └── index.js             # المسارات والتنقل بين الصفحات (6 صفحات)
    ├── assets/
    │   └── css/
    │       ├── main.css         # نظام التصميم الألوان والأشكال والأزرار
    │       └── animations.css   # الحركات والتأثيرات الزجاجية واللمسات التفاعلية
    ├── components/
    │   ├── Navbar.vue           # شريط التنقل العلوي وتغيير اللغة والقائمة الجانبية للموبايل
    │   ├── LanguageSwitcher.vue # زر تبديل اللغة (العربية | English)
    │   ├── Hero.vue             # القسم الرئيسي للواجهة بالرموز والأزرار
    │   ├── Services.vue         # قسم الخدمات
    │   ├── ServiceCard.vue      # بطاقات الخدمات التفاعلية
    │   ├── About.vue            # قسم عن الشركة والرؤية
    │   ├── WhyChooseUs.vue      # ركائز التميز (الجودة، الخبرة، السرعة، الاعتمادية)
    │   ├── Projects.vue         # معرض الأعمال والمشاريع المصنفة
    │   ├── RequestForm.vue      # نموذج طلب الخدمة والتحقق من الهاتف وتوليد الواتساب
    │   ├── Contact.vue          # معلومات الاتصال وساعات العمل واللوكيشن
    │   ├── Footer.vue           # التذييل السفلي بالروابط السريعة
    │   └── WhatsAppButton.vue   # زر الواتساب العائم الذكي
    └── views/
        ├── HomeView.vue         # الصفحة الرئيسية
        ├── AboutView.vue        # صفحة من نحن
        ├── ServicesView.vue     # صفحة الخدمات
        ├── ProjectsView.vue     # صفحة المشاريع
        ├── RequestView.vue      # صفحة طلب الخدمة
        └── ContactView.vue      # صفحة اتصل بنا
```

---

## 📱 كيفية تغيير رقم الواتساب (WhatsApp Configuration)

لتغيير رقم الواتساب الذي يستقبل طلبات العمل والرسائل:
1. افتح الملف: [src/config/whatsapp.js](file:///C:/Users/Dell/.gemini/antigravity/scratch/al-asad-refrigeration/src/config/whatsapp.js)
2. قم بتعديل المتغير `WHATSAPP_NUMBER`:
```javascript
// اكتب رقم الواتساب بـ كود الدولة بدون علامة + أو أصفار في البداية
// مثال لمصر: 201000000000
export const WHATSAPP_NUMBER = "201000000000";
export const COMPANY_PHONE = "01000000000"; // رقم الهاتف المعروض للاتصال المباشر
```

---

## 🏢 كيفية تغيير معلومات الشركة والترجمات (Company Details & Translations)

لتغيير نصوص الموقع، العناوين، أو إضافة خدمات جديدة:
1. افتح الملف: [src/data/translations.js](file:///C:/Users/Dell/.gemini/antigravity/scratch/al-asad-refrigeration/src/data/translations.js)
2. يمكنك تعديل النصوص باللغتين العربية والإنجليزية في الكائنين `ar` و `en`:
   - عنوان الشركة (Address)
   - مواعيد العمل (Working Hours)
   - تفاصيل الخدمات (Services)
   - رسائل الخطأ والتحقق (Validation Errors)

---

## 🚀 كيفية تشغيل المشروع محلياً (Local Development)

1. افتح مجلد المشروع في الـ Terminal / Command Prompt:
```bash
cd al-asad-refrigeration
```

2. قم بتثبيت المكتبيات والاعتمادات:
```bash
npm install
```

3. قم بتشغيل سيرفر التطوير المحلي:
```bash
npm run dev
```
سيظهر لك رابط تشغيل الموقع محلياً: `http://localhost:3000`

---

## 📦 كيفية بناء النسخة النهائية للإنتاج (Production Build)

لتجهيز الموقع للرفع على الاستضافة وإنشاء مجلد `dist`:

```bash
npm run build
```

سيتم إنشاء مجلد باسم `dist/` يحتوي على كافة الملفات المضغوطة والمهيأة للرفع بأعلى سرعة وأداء.

---

## 🌐 طرق رفع ونشر الموقع (Deployment Guide)

### 1. الرفع على Netlify أو Vercel (مجاني وبضغطة زر):
- اربط المجلد بحساب GitHub الخاص بك.
- في Netlify أو Vercel، اختر خيار Build Command: `npm run build` ومجلد النشر Output Directory: `dist`.

### 2. الرفع على استضافة عادية (cPanel / Hostinger):
- قم بتشغيل الأمر `npm run build`.
- افتح مجلد `dist/` الناتج بعد البناء.
- ارفع جميع محتويات مجلد `dist/` داخل مجلد `public_html` في cPanel.

---

## 👑 مميزات المشروع:
- **دعم كامل للغتين (العربية والإنجليزية)** مع تحويل اتجاه الصفحة تلقائياً (RTL / LTR).
- **منظومة طلب خدمة ذكية متكاملة** تقوم بالتحقق من صحة رقم الهاتف المصري وتنسيق رسالة واتساب احترافية جاهزة للإرسال مباشرة.
- **تصميم عصري فائق الجودة** بألوان التبريد والتجميد الزجاجية وتأثيرات الانزلاق.
- **جاهز تماماً لـ SEO ومحركات البحث** مع ملفات `robots.txt` و `sitemap.xml` والعناوين التفاعلية.
