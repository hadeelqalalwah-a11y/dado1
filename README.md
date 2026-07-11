# الطريق إلى الكنز 🤍 — لعبة دادو الرومانسية

موقع ويب تفاعلي بالكامل باللغة العربية (RTL)، مبني بـ React + Vite، يحتوي على مقدمة متحركة،
15 سؤالًا، مشهد رومانسي فاصل، مشهد ختامي، ورسالة سرية محمية بكلمة مرور.

---

## 1. طريقة تثبيت المشروع

تأكدي أولًا أن لديك Node.js (نسخة 18 أو أحدث) مثبتًا على جهازك.

```bash
# داخل مجلد المشروع
npm install
```

## 2. طريقة تشغيله محليًا

```bash
npm run dev
```

سيعطيك رابطًا مثل `http://localhost:5173` — افتحيه في المتصفح (يعمل جيدًا على الهاتف أيضًا عبر
نفس الشبكة إذا استخدمتِ `npm run dev -- --host`).

لبناء نسخة الإنتاج النهائية:

```bash
npm run build
npm run preview   # لمعاينة نسخة الإنتاج محليًا
```

## 3. طريقة إضافة الصور والموسيقى

كل الملفات التالية اختيارية — إن لم توجد، يظهر Placeholder أنيق بدل الصورة، وببساطة لا يعمل
الصوت بدون أخطاء.

ضعي الملفات داخل مجلد: `public/assets/`

| الملف | الاستخدام |
|---|---|
| `romantic-music.mp3` | الموسيقى الرومانسية الخلفية |
| `kiss-sound.mp3` | صوت قبلة اختياري في المشهد الفاصل |
| `couple-photo.jpg` | صورة المشهد الختامي |
| `secret-photo.jpg` | صورة الرسالة السرية |

إذا أردتِ تغيير أسماء الملفات أو مساراتها، عدّلي ملف `src/config/site.js` فقط.

## 4. طريقة إعداد EmailJS (بدون أي Backend)

الموقع يرسل جميع الإجابات تلقائيًا بعد السؤال الخامس عشر عبر خدمة [EmailJS](https://www.emailjs.com/)
مباشرة من المتصفح، بدون كلمة مرور Gmail وبدون أي Secret Key داخل الكود.

### الخطوات:

1. أنشئي حسابًا مجانيًا على [emailjs.com](https://www.emailjs.com/).
2. من لوحة التحكم اذهبي إلى **Email Services** → **Add New Service** واربطي حساب Gmail الخاص
   بالبريد المستقبِل (أو أي مزود بريد تدعمه الخدمة). ستحصلين على **Service ID**.
3. اذهبي إلى **Email Templates** → **Create New Template**. صمّمي قالب الرسالة، واستخدمي
   المتغيرات التالية داخل القالب:
   - `{{subject}}` — عنوان الرسالة
   - `{{message}}` — نص الإجابات الكامل المنسّق
   - `{{finished_at}}` — تاريخ ووقت إنهاء اللعبة
   - `{{to_email}}` — البريد المستقبِل (تأكدي أيضًا من ضبط حقل "To Email" في إعدادات القالب
     نفسه على البريد المطلوب، لأن بعض حسابات EmailJS تتجاهل `to_email` القادم من الكود لأسباب أمنية)

   ستحصلين على **Template ID**.
4. من إعدادات الحساب: **Account** → **General** ستجدين **Public Key**.
5. أنشئي ملف `.env` في جذر المشروع (انسخي `.env.example`) وضعي فيه القيم:

```env
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
```

6. أعيدي تشغيل `npm run dev` بعد إضافة الملف حتى تُقرأ المتغيرات الجديدة.

> **ملاحظة أمنية:** لا تضعي أبدًا كلمة مرور Gmail أو أي Private Key داخل الكود. Public Key الخاص
> بـ EmailJS مصمم للاستخدام من طرف المتصفح ولا يُعتبر سرًا حساسًا مثل كلمة المرور.

البريد الإلكتروني المستقبِل موجود في `src/config/emailjs.js` (`hadeelqalalwah@gmail.com`)، ولا يظهر
أبدًا داخل واجهة الموقع.

## 5. طريقة النشر على Vercel أو Netlify

### Vercel

1. ارفعي المشروع إلى مستودع GitHub.
2. من [vercel.com](https://vercel.com) اختاري **Add New Project** واربطي المستودع.
3. Vercel سيكتشف تلقائيًا أنه مشروع Vite (Build Command: `npm run build`, Output: `dist`).
4. أضيفي متغيرات البيئة الثلاثة (الخطوة التالية) قبل الضغط على Deploy.

### Netlify

1. ارفعي المشروع إلى GitHub.
2. من [netlify.com](https://netlify.com) اختاري **Add new site** → **Import an existing project**.
3. اضبطي: Build command = `npm run build`, Publish directory = `dist`.
4. أضيفي متغيرات البيئة كما بالخطوة التالية.

## 6. طريقة إضافة Environment Variables على المنصة

في كل من Vercel و Netlify، من إعدادات المشروع (Project Settings → Environment Variables)
أضيفي المتغيرات الثلاثة نفسها الموجودة في `.env`:

```
VITE_EMAILJS_SERVICE_ID
VITE_EMAILJS_TEMPLATE_ID
VITE_EMAILJS_PUBLIC_KEY
```

ثم أعيدي عملية الـ Deploy حتى تُقرأ القيم الجديدة أثناء البناء.

---

## هيكل المشروع

```
src/
  data/questions.js       ← كل نصوص الأسئلة والرسائل (عدّلي هنا بسهولة)
  config/site.js          ← مسارات الصور والموسيقى
  config/emailjs.js        ← إعدادات EmailJS والبريد المستقبِل
  utils/normalize.js        ← تطبيع النصوص العربية والتواريخ
  utils/validators.js       ← منطق قبول/رفض كل إجابة
  utils/storage.js          ← حفظ التقدم في localStorage
  utils/email.js            ← بناء نص البريد وإرساله عبر EmailJS
  components/               ← كل واجهات اللعبة (المقدمة، الأسئلة، الختام، الرسالة السرية...)
```

## ملاحظات مهمة حول الأمان

* كل التحقق من الإجابات وكلمة سر الرسالة السرية يتم داخل المتصفح (الواجهة الأمامية) فقط،
  ولا يوجد أي Backend حقيقي. هذا يعني أن مستخدمًا متمرّسًا تقنيًا نظريًا يمكنه فتح أدوات
  المطوّر ومشاهدة الكود. الموقع مصمم كتجربة رومانسية شخصية وليس كنظام حماية بيانات حقيقي.
* لا يوجد أي كلمة مرور حقيقية أو Secret Key مخزّنة في الكود — فقط معرّفات EmailJS العامة
  (Public Key) وهي آمنة للاستخدام من طرف المتصفح حسب توثيق EmailJS نفسه.

استمتعي باللعبة يا دلوعة 🤍
