# Y0 AI Code Generator 🤖

> منصة ذكية لتوليد الأكواد البرمجية والتطبيقات والألعاب باستخدام الذكاء الاصطناعي

[![React](https://img.shields.io/badge/React-18.2.0-blue)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0.8-purple)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.0-38bdf8)](https://tailwindcss.com/)

## ✨ المميزات الرئيسية

### 🎯 توليد الكود الذكي
- **توليد من الأفكار النصية** - اكتب فكرتك البرمجية بالكلمات وسيقوم الذكاء الاصطناعي بتحويلها إلى كود
- **دعم لغات متعددة** - React, Vue, Python, Java, Node.js, PHP, Go, Rust, Unity
- **توليد مشاريع كاملة** - ليس فقط ملف واحد، بل مشاريع كاملة مع البنية المنظمة

### 🤖 دعم متعدد لـ AI Providers
- **OpenAI** - GPT-4 و GPT-3.5
- **Claude** - من Anthropic
- **Gemini** - من Google

### 🛠️ أدوات التطوير
- **معاينة مباشرة** - عرض الكود المولد في الوقت الفعلي
- **محرر كود متطور** - تعديل وتحسين الكود مباشرة
- **تحميل كـ ZIP** - حمل المشروع كامل كملف مضغوط
- **حفظ محلي** - حفظ المشاريع في المتصفح

### 🌐 ميزات إضافية
- **مشاركة المشاريع** - شارك مشروعك عبر رابط فريد
- **واجهة عربية كاملة** - تجربة مستخدم محلية باللغة العربية
- **تصميم متجاوب** - يعمل على جميع الأجهزة (Desktop, Tablet, Mobile)

## 🛠️ التقنيات المستخدمة

```json
{
  "Frontend": "React 18.2.0",
  "Build Tool": "Vite 5.0.8",
  "Styling": "Tailwind CSS 3.4.0",
  "Router": "React Router v6",
  "Icons": "React Icons",
  "Animations": "Framer Motion",
  "AI Providers": ["OpenAI", "Claude", "Gemini"]
}
```

## 🚀 التثبيت والتشغيل

### المتطلبات الأساسية
- **Node.js** 16 أو أحدث
- **npm** أو **yarn** أو **pnpm**

### خطوات التثبيت

#### 1. استنساخ المشروع
```bash
git clone https://github.com/y0ussefmahmoud/Y0-AI-Code-Generator.git
cd Y0-AI-Code-Generator
```

#### 2. تثبيت التبعيات
```bash
npm install
```

#### 3. إعداد متغيرات البيئة
```bash
# انسخ ملف المثال
cp .env.example .env

# افتح ملف .env واملأ API Keys
# VITE_OPENAI_API_KEY=your_key_here
# VITE_CLAUDE_API_KEY=your_key_here
# VITE_GEMINI_API_KEY=your_key_here
```

**كيفية الحصول على API Keys:**
- **OpenAI**: [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
- **Claude**: [console.anthropic.com](https://console.anthropic.com/)
- **Gemini**: [makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey)

#### 4. تشغيل خادم التطوير
```bash
npm run dev
```

سيفتح التطبيق على: `http://localhost:3000`

#### 5. بناء المشروع للإنتاج
```bash
npm run build
```

الملفات المبنية ستكون في مجلد `dist/`

#### 6. معاينة البناء
```bash
npm run preview
```

## 📁 هيكل المشروع

```
Y0-AI-Code-Generator/
├── public/              # الملفات الثابتة (أيقونات، صور)
├── src/
│   ├── components/      # المكونات القابلة لإعادة الاستخدام
│   ├── pages/          # صفحات التطبيق (Home, Projects, About)
│   ├── services/       # خدمات API والاتصالات الخارجية
│   │   └── aiService.js    # خدمة استدعاءات AI APIs
│   ├── utils/          # الوظائف المساعدة
│   │   ├── zipGenerator.js  # توليد ملفات ZIP
│   │   ├── shareService.js  # خدمة المشاركة
│   │   └── constants.js     # الثوابت
│   ├── hooks/          # Custom React Hooks
│   │   ├── useLocalStorage.js  # إدارة LocalStorage
│   │   ├── useAI.js           # إدارة استدعاءات AI
│   │   └── useCodeEditor.js   # إدارة محرر الأكواد
│   ├── context/        # React Context Providers
│   │   ├── ProjectContext.jsx  # إدارة المشاريع
│   │   ├── ThemeContext.jsx    # إدارة الثيم (Dark/Light)
│   │   └── AIContext.jsx       # إدارة إعدادات AI
│   ├── App.jsx         # المكون الرئيسي
│   ├── main.jsx        # نقطة الدخول
│   └── index.css       # الأنماط العامة
├── package.json
├── vite.config.js      # تكوين Vite
├── tailwind.config.js  # تكوين Tailwind CSS
├── postcss.config.js   # تكوين PostCSS
└── README.md
```

## 📖 كيفية الاستخدام

### 1. اختيار AI Provider
- اختر مزود الذكاء الاصطناعي المفضل (OpenAI, Claude, أو Gemini)
- أدخل API Key الخاص بك (أو استخدم المفتاح المحفوظ)

### 2. كتابة الفكرة البرمجية
- اكتب وصفاً واضحاً لما تريد بناؤه
- مثال: "صفحة تسجيل دخول بسيطة باستخدام React"

### 3. اختيار لغة البرمجة
- اختر لغة البرمجة المفضلة (أو اتركها تلقائية)
- اللغات المدعومة: React, Vue, Python, Java, Node.js, PHP, Go, Rust, Unity

### 4. توليد الكود
- انقر على زر "توليد الكود" أو "Generate Code"
- انتظر حتى يكمل الذكاء الاصطناعي التوليد

### 5. معاينة وتعديل
- عاين الكود المولد في المحرر
- قم بالتعديلات المطلوبة مباشرة

### 6. تحميل المشروع
- انقر على "تحميل كـ ZIP" لتحميل المشروع كامل
- أو احفظ المشروع محلياً للعودة إليه لاحقاً

## 🔒 الأمان والخصوصية

### ⚠️ تحذيرات مهمة:
- **لا ترفع ملف `.env` إلى Git** - يحتوي على API Keys الخاصة
- **احفظ API Keys بأمان** - لا تشاركها مع أحد
- **راقب استخدام API** - كل استدعاء يكلف مالاً (حسب المزود)
- **احذف المشاريع الحساسة** - لا تخزن معلومات حساسة في المشاريع المحفوظة محلياً

## 🎨 التخصيص

### الألوان والثيم
يمكن تخصيص الألوان من ملف `tailwind.config.js`:
```js
colors: {
  primary: '#3b82f6',
  secondary: '#8b5cf6',
  accent: '#10b981',
}
```

### الخطوط
الخطوط الحالية: Cairo و Tajawal (دعم العربية)
يمكن تغييرها من `index.html` و `tailwind.config.js`

## 🤝 المساهمة

نرحب بمساهماتكم! للمساهمة:

1. Fork المشروع
2. إنشاء فرع جديد (`git checkout -b feature/amazing-feature`)
3. Commit التغييرات (`git commit -m 'Add amazing feature'`)
4. Push للفرع (`git push origin feature/amazing-feature`)
5. فتح Pull Request

## 📄 الترخيص

هذا المشروع مرخص تحت رخصة **MIT License** - راجع ملف [LICENSE](LICENSE) للتفاصيل.

## 👨‍💻 المطور

**Y0ussefMahmoud**
- GitHub: [@y0ussefmahmoud](https://github.com/y0ussefmahmoud)
- Email: info@y0hardware.com

## 📝 ملاحظات

- هذا المشروع في مرحلة التطوير النشطة
- نرحب بالاقتراحات والأفكار الجديدة
- للإبلاغ عن مشاكل أو طلب ميزات، افتح Issue جديد

---

**🚀 ابدأ الآن:** `npm install && npm run dev`

