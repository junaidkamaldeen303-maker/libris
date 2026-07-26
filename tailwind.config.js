/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#D4883B',
        warm: {
          bg: '#F5EAD8',
          container: '#FDF8F0',
          paper: '#FDF8F0',
          border: '#E8DDD0',
        },
        text: {
          primary: '#4A3B32',
          secondary: '#8B7355',
          muted: '#C4B5A0',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(0, 0, 0, 0.08)',
        card: '0 8px 20px -6px rgba(0, 0, 0, 0.06)',
        hover: '0 20px 35px -12px rgba(0, 0, 0, 0.12)',
      },
      borderRadius: {
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}