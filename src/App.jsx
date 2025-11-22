import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Projects from './pages/Projects'
import About from './pages/About'

/**
 * المكون الرئيسي للتطبيق
 * 
 * هذا الملف يحتوي على بنية التطبيق الرئيسية:
 * - React Router: للتنقل بين الصفحات
 * - Context Providers: لإدارة الحالة العامة (سيتم إضافتها لاحقاً)
 * - Layout الأساسي: Header, Content, Footer (سيتم إضافتها لاحقاً)
 * 
 * الصفحات الحالية:
 * - Home: الصفحة الرئيسية
 * - Projects: صفحة المشاريع المحفوظة
 * - About: صفحة معلومات المشروع
 */

function App() {
  return (
    <BrowserRouter>
      {/* Context Providers سيتم إضافتها هنا لاحقاً */}
      {/* مثل: ProjectContext, ThemeContext, AIContext */}
      
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        {/* Header سيتم إضافته هنا لاحقاً */}
        
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        
        {/* Footer سيتم إضافته هنا لاحقاً */}
      </div>
    </BrowserRouter>
  )
}

export default App

/**
 * ملاحظات للمراحل القادمة:
 * - إضافة Header component مع روابط التنقل
 * - إضافة Footer component
 * - إضافة Context Providers لإدارة الحالة
 * - إضافة صفحة Code Generator الرئيسية
 * - إضافة صفحة Project Details
 * - إضافة صفحة 404 (Not Found)
 */

