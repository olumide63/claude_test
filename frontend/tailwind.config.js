/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          900: '#001f3f',
        },
        dark: {
          bg: '#0f1419',
          card: '#1a1f2e',
          border: '#2a3142',
        },
        accent: {
          cyan: '#00d9ff',
          blue: '#0066ff',
        }
      },
      fontFamily: {
        sans: ['system-ui', 'sans-serif'],
        mono: ['Monaco', 'Courier New', 'monospace'],
      }
    }
  },
  plugins: [],
  darkMode: 'class'
}
