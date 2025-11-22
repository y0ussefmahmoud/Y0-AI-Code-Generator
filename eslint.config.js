import js from '@eslint/js'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

/**
 * ملف تكوين ESLint
 * 
 * ESLint هو أداة للتحقق من جودة الكود واكتشاف الأخطاء
 * هذا الملف يحدد القواعد والإعدادات المستخدمة
 */
export default [
  // القواعد الأساسية لـ JavaScript
  {
    ignores: ['dist', 'node_modules'],
  },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: {
        // متغيرات Vite
        import: 'readonly',
        process: 'readonly',
      },
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true, // تفعيل دعم JSX
        },
      },
    },
    settings: {
      react: {
        version: '18.2', // إصدار React المستخدم
      },
    },
    plugins: {
      react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      // قواعد React الموصى بها
      ...react.configs.recommended.rules,
      
      // قواعد React Hooks
      ...reactHooks.configs.recommended.rules,
      
      // إصلاح تلقائي لمشاكل React Refresh
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
      
      // السماح ببعض التحذيرات غير الحرجة
      'react/prop-types': 'off', // يمكن تفعيلها لاحقاً إذا لزم الأمر
      'react/react-in-jsx-scope': 'off', // غير مطلوب في React 17+
    },
  },
]

