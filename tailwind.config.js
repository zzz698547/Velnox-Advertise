/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#020617',
          900: '#0f172a',
          800: '#1e293b',
        },
        gold: {
          50: '#fff9ec',
          100: '#fff0c7',
          200: '#ffe290',
          300: '#ffd35c',
          400: '#f5c55a',
          500: '#d4af37',
          600: '#b88b1f',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(212,175,55,0.28), 0 12px 45px rgba(212,175,55,0.18)',
        glass: '0 20px 60px rgba(2, 6, 23, 0.45)',
      },
      backgroundImage: {
        'gold-radial':
          'radial-gradient(circle at top, rgba(212,175,55,0.22), transparent 35%), radial-gradient(circle at 80% 20%, rgba(255,215,128,0.12), transparent 20%)',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '100% 50%' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.55 },
          '50%': { opacity: 1 },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        shimmer: 'shimmer 5s ease infinite',
        pulseGlow: 'pulseGlow 2.8s ease-in-out infinite',
      },
      borderRadius: {
        xl2: '1rem',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        body: ['"M PLUS Rounded 1c"', '"Microsoft JhengHei UI"', '"PingFang TC"', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
