import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

/**
 * نقطة الدخول الرئيسية للتطبيق
 * 
 * هذا الملف يقوم بتركيب (mounting) مكون App الرئيسي في عنصر #root
 * في ملف index.html
 * 
 * React.StrictMode:
 * - يكتشف المشاكل المحتملة في التطبيق
 * - يتحقق من المكونات غير الآمنة
 * - يحذر من استخدام APIs قديمة
 * - يساعد في تطوير أفضل للممارسات
 */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

/**
 * ملاحظات:
 * - ReactDOM.createRoot() هو الطريقة الحديثة لتركيب React (React 18+)
 * - StrictMode يعمل فقط في بيئة التطوير ولا يؤثر على الإنتاج
 * - جميع المكونات يجب أن تكون داخل <App />
 */

