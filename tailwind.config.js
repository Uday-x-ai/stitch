/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f7ff',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          900: '#312e81',
        },
        method: {
          get: '#10b981',
          post: '#6366f1',
          put: '#f59e0b',
          delete: '#ef4444',
        }
      }
    }
  },
  plugins: [],
}