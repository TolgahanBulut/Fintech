/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        fintech: {
          green: '#A3E635',
          'green-dark': '#84cc16',
          dark: '#1a1a1a',
          gray: '#6b7280',
          'gray-light': '#f3f4f6',
          'gray-border': '#e5e7eb',
        },
      },
      screens: {
        'xl-custom': '1300px',
      },
      fontFamily: {
        sans: ['Kumbh Sans', 'system-ui', 'sans-serif'],
        gordita: ['Gordita', 'sans-serif'],
      },
      animation: {
        shimmer: 'shimmer 1.5s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
    },
  },
  plugins: [
    function({ addComponents }) {
      addComponents({
        // Table Header
        '.text-table-header': {
          fontFamily: 'Kumbh Sans, sans-serif',
          fontWeight: '600',
          fontSize: '12px',
          lineHeight: '100%',
          letterSpacing: '0',
          color: 'rgba(146, 158, 174, 1)',
        },
        // Body Text Variants
        '.text-body-primary': {
          fontFamily: 'Kumbh Sans, sans-serif',
          fontWeight: '500',
          fontSize: '14px',
          lineHeight: '100%',
          letterSpacing: '0',
          color: 'rgba(27, 33, 45, 1)',
        },
        '.text-body-secondary': {
          fontFamily: 'Kumbh Sans, sans-serif',
          fontWeight: '400',
          fontSize: '12px',
          lineHeight: '100%',
          letterSpacing: '0',
          color: 'rgba(146, 158, 174, 1)',
        },
        '.text-body-bold': {
          fontFamily: 'Kumbh Sans, sans-serif',
          fontWeight: '600',
          fontSize: '14px',
          lineHeight: '100%',
          letterSpacing: '0',
          color: 'rgba(27, 33, 45, 1)',
        },
        '.text-body-medium': {
          fontFamily: 'Kumbh Sans, sans-serif',
          fontWeight: '500',
          fontSize: '14px',
          lineHeight: '100%',
          letterSpacing: '0',
          color: 'rgba(146, 158, 174, 1)',
        },
        '.text-transfer-name': {
          fontFamily: 'Kumbh Sans, sans-serif',
          fontWeight: '600',
          fontSize: '14px',
          lineHeight: '100%',
          letterSpacing: '0',
          color: '#1B212D',
        },
        '.text-transfer-date': {
          fontFamily: 'Kumbh Sans, sans-serif',
          fontWeight: '500',
          fontSize: '12px',
          lineHeight: '100%',
          letterSpacing: '0',
          color: '#929EAE',
        },
        '.text-transfer-amount': {
          fontFamily: 'Kumbh Sans, sans-serif',
          fontWeight: '600',
          fontSize: '16px',
          lineHeight: '100%',
          letterSpacing: '0',
          textAlign: 'right',
          color: '#000000',
        },
        '.text-view-all': {
          fontFamily: 'Kumbh Sans, sans-serif',
          fontWeight: '600',
          fontSize: '14px',
          lineHeight: '100%',
          letterSpacing: '0',
          textAlign: 'right',
          color: 'rgba(41, 160, 115, 1)',
        },
      })
    }
  ],
}