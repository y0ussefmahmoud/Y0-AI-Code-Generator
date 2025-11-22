/**
 * ملف تكوين PostCSS
 * 
 * PostCSS هو أداة لتحويل CSS باستخدام JavaScript plugins
 * يستخدم هنا لمعالجة Tailwind CSS وإضافة prefixes تلقائياً
 */
export default {
  plugins: {
    // Tailwind CSS: يعالج directives مثل @tailwind base/components/utilities
    tailwindcss: {},
    
    // Autoprefixer: يضيف prefixes تلقائياً للمتصفحات القديمة
    // مثل -webkit-, -moz-, -ms- للتأكد من التوافق
    autoprefixer: {},
  },
}

