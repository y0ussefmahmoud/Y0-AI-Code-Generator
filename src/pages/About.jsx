/**
 * صفحة "عن المشروع" (About Page)
 * 
 * تحتوي على معلومات عن المشروع:
 * - الوصف والأهداف
 * - التقنيات المستخدمة
 * - معلومات المطور
 * - روابط التواصل
 */

function About() {
  return (
    <div className="min-h-screen py-12">
      <div className="container-custom max-w-4xl mx-auto">
        {/* العنوان */}
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          عن المشروع ℹ️
        </h1>
        
        <div className="space-y-8">
          {/* الوصف */}
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              ما هو Y0 AI Code Generator؟
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Y0 AI Code Generator هي منصة ذكية تمكّن المطورين والمبتدئين من توليد الأكواد البرمجية
              والتطبيقات والألعاب بسهولة باستخدام الذكاء الاصطناعي. فقط اكتب فكرتك البرمجية
              بالكلمات وسيقوم الذكاء الاصطناعي بتحويلها إلى كود حقيقي جاهز للاستخدام.
            </p>
          </div>
          
          {/* الأهداف */}
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              الأهداف 🎯
            </h2>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li className="flex items-start">
                <span className="mr-2">✅</span>
                <span>تسهيل عملية البرمجة للمبتدئين والمحترفين</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✅</span>
                <span>تسريع تطوير المشاريع البرمجية</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✅</span>
                <span>دعم متعدد للغات البرمجة ومزودي AI</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">✅</span>
                <span>توفير واجهة عربية كاملة وسهلة الاستخدام</span>
              </li>
            </ul>
          </div>
          
          {/* التقنيات */}
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              التقنيات المستخدمة 🛠️
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Frontend</h3>
                <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                  <li>• React 18.2.0</li>
                  <li>• Vite 5.0.8</li>
                  <li>• Tailwind CSS 3.4.0</li>
                  <li>• React Router v6</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">AI Providers</h3>
                <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                  <li>• OpenAI (GPT-4, GPT-3.5)</li>
                  <li>• Claude (Anthropic)</li>
                  <li>• Gemini (Google)</li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* معلومات المطور */}
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              المطور 👨‍💻
            </h2>
            <div className="space-y-2 text-gray-700 dark:text-gray-300">
              <p><strong>الاسم:</strong> Y0ussefMahmoud</p>
              <p><strong>البريد الإلكتروني:</strong> info@y0hardware.com</p>
              <p><strong>GitHub:</strong> 
                <a 
                  href="https://github.com/y0ussefmahmoud" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:underline mr-2"
                >
                  @y0ussefmahmoud
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About

/**
 * ملاحظات:
 * - هذه الصفحة تحتوي على معلومات ثابتة
 * - يمكن إضافة المزيد من الأقسام لاحقاً (Roadmap, Contributors, etc.)
 * - يمكن إضافة روابط التواصل الاجتماعي
 */

