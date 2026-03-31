/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      colors: {
        ink: {
          50:  '#f7f6f3',
          100: '#edeae3',
          200: '#d9d4c8',
          300: '#c0b9a8',
          400: '#a39888',
          500: '#8a7d6e',
          600: '#6e6357',
          700: '#564e44',
          800: '#3d3830',
          900: '#24211c',
          950: '#131109',
        },
        gold: {
          50:  '#fdf9ec',
          100: '#f9efca',
          200: '#f3dd91',
          300: '#ecc750',
          400: '#e5b027',
          500: '#d4960f',
          600: '#b5740b',
          700: '#8f550d',
          800: '#754312',
          900: '#633914',
        },
        sage: {
          50:  '#f3f7f3',
          100: '#e3ede3',
          200: '#c8dac9',
          300: '#a0bea2',
          400: '#729e75',
          500: '#527f55',
          600: '#3f6542',
          700: '#345136',
          800: '#2b412e',
          900: '#243527',
        },
        danger: {
          50:  '#fff1f0',
          100: '#ffe0de',
          200: '#ffc0bc',
          300: '#ff928b',
          400: '#ff5a4f',
          500: '#f83025',
          600: '#d91c12',
          700: '#b61710',
          800: '#961714',
          900: '#7c1a16',
        }
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
        'slide-in': 'slideIn 0.4s ease forwards',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'shimmer': 'shimmer 2s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-12px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
