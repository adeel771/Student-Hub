/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#050506',
          900: '#08080b',
          850: '#0b0b0f',
          800: '#101014',
          700: '#16161c',
          600: '#1d1d25',
          500: '#26262f',
        },
        line: '#23232b',
        orange: {
          DEFAULT: '#ff5a1f',
          300: '#ffb18f',
          400: '#ff8455',
          500: '#ff5a1f',
          600: '#ec4708',
          700: '#c53a05',
        },
        teal: {
          DEFAULT: '#1fe3a6',
          300: '#8ffbd8',
          400: '#4bf0c2',
          500: '#1fe3a6',
          600: '#0bbd88',
          700: '#078a64',
        },
        bone: '#f4f1ea',
        sand: '#e6e0d4',
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        '10xl': '10rem',
        '11xl': '12rem',
      },
      letterSpacing: {
        tightest: '-0.055em',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      boxShadow: {
        glow: '0 0 80px rgba(255, 90, 31, 0.25)',
        'glow-teal': '0 0 90px rgba(31, 227, 166, 0.18)',
        lift: '0 30px 80px -20px rgba(0,0,0,0.8)',
      },
      animation: {
        marquee: 'marquee 36s linear infinite',
        'marquee-reverse': 'marquee-reverse 40s linear infinite',
        'spin-slow': 'spin 18s linear infinite',
        'pulse-glow': 'pulseGlow 5s ease-in-out infinite',
        float: 'float 7s ease-in-out infinite',
        scan: 'scan 6s linear infinite',
        blink: 'blink 1.1s step-end infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.08)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(400%)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
