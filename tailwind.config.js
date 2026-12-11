/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#f0f4ff',
          100: '#e0eaff',
          200: '#c7d7fe',
          500: '#2563eb',
          600: '#1d4ed8',
          700: '#1e3a8a',
          800: '#172554',
          900: '#0f172a',
          950: '#050d1f',
        },
        iot: {
          light:  '#e0f2fe',
          brand:  '#0284c7',
          cyan:   '#06b6d4',
          accent: '#38bdf8',
        },
        auth: {
          success:    '#059669',
          'success-bg': '#ecfdf5',
          danger:     '#dc2626',
          'danger-bg':  '#fef2f2',
          warning:    '#d97706',
          'warning-bg': '#fffbeb',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'card':       '0 1px 4px rgba(15,23,42,0.06), 0 4px 16px rgba(15,23,42,0.04)',
        'card-hover': '0 4px 20px rgba(15,23,42,0.10), 0 1px 6px rgba(15,23,42,0.06)',
        'panel':      '0 0 0 1px rgba(15,23,42,0.07), 0 8px 32px rgba(15,23,42,0.08)',
      }
    },
  },
  plugins: [],
}
