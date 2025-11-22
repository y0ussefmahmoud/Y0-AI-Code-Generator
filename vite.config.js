import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * ملف تكوين Vite للمشروع
 * 
 * Vite هو build tool سريع يستخدم للبناء والتطوير
 * هذا الملف يحدد إعدادات المشروع وأدوات التطوير
 */
export default defineConfig({
  // Plugins المستخدمة في المشروع
  plugins: [
    react(), // Plugin لدعم React و JSX
  ],

  // المسار الأساسي للمشروع (سيتم تحديده لاحقاً حسب الاستضافة)
  // يمكن تغييره إلى '/Y0-AI-Code-Generator/' عند النشر على GitHub Pages
  base: '/',

  // تكوينات البناء للإنتاج
  build: {
    outDir: 'dist', // مجلد الإخراج للبناء
    sourcemap: false, // تعطيل source maps لتقليل حجم الملفات
    rollupOptions: {
      output: {
        manualChunks: undefined, // يمكن تخصيص تقسيم الحزم هنا
      },
    },
  },

  // تكوينات خادم التطوير
  server: {
    port: 3000, // المنفذ المستخدم للتطوير (نفس المنفذ المستخدم في المشروع الحالي)
    host: true, // السماح بالوصول من الشبكة المحلية (مفيد للاختبار على الأجهزة الأخرى)
  },
})

