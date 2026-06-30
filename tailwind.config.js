/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./main.js",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          blue: {
            50: '#f0f4f8',
            100: '#dbe3ed',
            500: '#1e3a8a', // Deep trust blue
            600: '#1d4ed8',
            700: '#1d40af',
            800: '#1e3a8a',
            900: '#172554', // Dark blue background
          },
          green: {
            50: '#ecfdf5',
            100: '#d1fae5',
            500: '#10b981', // Welfare emerald green
            600: '#059669',
            700: '#047857',
            800: '#065f46',
            950: '#022c22',
          },
          orange: {
            500: '#f97316',
          }
        },
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'ping-slow': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
        'wave-grow': 'waveGrow 1.2s ease-in-out infinite',
      },
      keyframes: {
        waveGrow: {
          '0%, 100%': { transform: 'scaleY(0.3)' },
          '50%': { transform: 'scaleY(1)' },
        }
      }
    },
  },
  plugins: [],
}
