/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./services/**/*.{js,ts,jsx,tsx}",
    "./utils/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Geist Sans', 'Inter', 'sans-serif'],
        georgia: ['Georgia', 'serif'],
      },
      colors: {
        'primary': {
          '50': '#e8eef9',
          '100': '#d1ddf3',
          '200': '#a3bbe7',
          '300': '#7599db',
          '400': '#4777cf',
          '500': '#2a4f8f',
          '600': '#1a2954',
          '700': '#152143',
          '800': '#101932',
          '900': '#0b1121',
          '950': '#060910',
        },
        'background': '#0A0A0A',
        'surface': '#1A1A1A',
        'muted': '#888888',
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'slide-up': 'slide-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'stars': 'stars 120s linear infinite',
        'aurora-glow': 'aurora-glow 20s linear infinite alternate',
        'blob-animate': 'blob-animate 15s infinite ease-in-out',
      },
      keyframes: {
        'fade-in': {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        'slide-up': {
          'from': { transform: 'translateY(20px)', opacity: '0' },
          'to': { transform: 'translateY(0)', opacity: '1' },
        },
        'stars': {
          'from': { 'background-position': '0 0' },
          'to': { 'background-position': '-10000px 5000px' },
        },
        'aurora-glow': {
          '0%': { transform: 'translateX(-10%) translateY(5%) scale(1.2) rotate(0deg)' },
          '100%': { transform: 'translateX(10%) translateY(-5%) scale(1.2) rotate(15deg)' }
        },
        'blob-animate': {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
