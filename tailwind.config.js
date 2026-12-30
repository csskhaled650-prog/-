/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F5F0E5',
          100: '#FBF9F4',
          200: '#EFE8D9',
          300: '#E2D8C4',
          400: '#CFC2A8',
        },
        ink: {
          900: '#171310',
          800: '#26201A',
          700: '#3D352C',
          600: '#6C6156',
          500: '#948A7D',
          400: '#B6AC9F',
        },
        tomato: {
          400: '#E24A35',
          500: '#D6392A',
          600: '#B52D1F',
        },
        olive: {
          400: '#6E7D5A',
          500: '#546147',
        },
      },
      fontFamily: {
        display: ['Tajawal', 'system-ui', 'sans-serif'],
        body: ['Almarai', 'system-ui', 'sans-serif'],
        latin: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        mega: '0.4em',
      },
      boxShadow: {
        card: '0 1px 2px rgba(23,19,16,0.05), 0 18px 40px -26px rgba(23,19,16,0.45)',
        lift: '0 26px 60px -30px rgba(23,19,16,0.55)',
        solid: '6px 6px 0 0 #171310',
      },
      animation: {
        marquee: 'marquee 34s linear infinite',
        'spin-slow': 'spin 26s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
