/** @type {import('tailwindcss').Config} */

/**
 * ملف تكوين Tailwind CSS
 * 
 * Tailwind CSS هو framework CSS utility-first
 * هذا الملف يحدد الألوان والخطوط والمكونات المخصصة
 */
export default {
  // الملفات التي سيقوم Tailwind بفحصها للأنماط المستخدمة
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  // تفعيل الوضع الليلي (Dark Mode)
  // يتم التبديل بين الوضع الليلي والنهاري عبر class على العنصر الجذر
  darkMode: 'class',

  // تخصيص الثيم والألوان
  theme: {
    extend: {
      // الألوان الأساسية المخصصة
      colors: {
        primary: {
          DEFAULT: '#3b82f6', // أزرق أساسي
          dark: '#2563eb',
          light: '#60a5fa',
        },
        secondary: {
          DEFAULT: '#8b5cf6', // بنفسجي ثانوي
          dark: '#7c3aed',
          light: '#a78bfa',
        },
        accent: {
          DEFAULT: '#10b981', // أخضر مميز
          dark: '#059669',
          light: '#34d399',
        },
      },

      // الخطوط المخصصة (دعم العربية)
      fontFamily: {
        sans: ['Cairo', 'Tajawal', 'sans-serif'], // خطوط عربية جميلة
        arabic: ['Cairo', 'Tajawal'],
      },

      // Breakpoints مخصصة للتجاوب (اختياري)
      screens: {
        'xs': '475px',
        // يمكن إضافة breakpoints أخرى هنا
      },

      // الظلال المخصصة
      boxShadow: {
        'soft': '0 2px 15px rgba(0, 0, 0, 0.1)',
        'medium': '0 4px 20px rgba(0, 0, 0, 0.15)',
      },

      // الحدود المخصصة
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
    },
  },

  // Plugins الإضافية (يمكن إضافة plugins مثل forms, typography)
  plugins: [],
}

