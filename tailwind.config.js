/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        satoshi: ['Satoshi', 'Inter', 'system-ui', 'sans-serif'],
        inter: ['Inter', 'system-ui', 'sans-serif'],
        geist: ['Geist', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        fynsec: {
          bg: '#F8F7F4',
          'bg-dark': '#0a0a0b',
          panel: '#1d1d20',
          'panel-dark': '#161618',
          ink: '#111112',
          muted: '#6b6966',
          'muted-dark': '#8b8b8d',
          neon: '#D7FF45',
          gold: '#FFD84D',
          blue: '#4A90E2',
          line: 'rgba(0,0,0,0.08)',
          'line-dark': 'rgba(255,255,255,0.1)',
          glass: 'rgba(255,255,255,0.6)',
          'glass-dark': 'rgba(30,30,32,0.6)',
        },
      },
      borderRadius: {
        '4xl': '30px',
        '5xl': '40px',
      },
      fontSize: {
        'hero': ['clamp(48px, 5.8vw, 80px)', { lineHeight: '0.96', letterSpacing: '-0.04em', fontWeight: '700' }],
        'hero-sm': ['clamp(36px, 10vw, 56px)', { lineHeight: '1', letterSpacing: '-0.035em', fontWeight: '700' }],
        'display': ['clamp(40px, 4.5vw, 68px)', { lineHeight: '1', letterSpacing: '-0.04em', fontWeight: '600' }],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 8s ease-in-out infinite',
        'float-delayed': 'float-delayed 7s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'blob': 'blob 7s ease-in-out infinite',
        'blob-reverse': 'blob-reverse 8s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'spin-slow': 'spin 20s linear infinite',
        'particle-drift': 'particle-drift 15s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(2deg)' },
        },
        'float-delayed': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '33%': { transform: 'translateY(-12px) rotate(-1deg)' },
          '66%': { transform: 'translateY(-8px) rotate(1deg)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(215, 255, 69, 0.3), 0 0 60px rgba(215, 255, 69, 0.1)' },
          '50%': { boxShadow: '0 0 30px rgba(215, 255, 69, 0.5), 0 0 80px rgba(215, 255, 69, 0.2)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '25%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '50%': { transform: 'translate(-20px, 20px) scale(0.95)' },
          '75%': { transform: 'translate(20px, 30px) scale(1.05)' },
        },
        'blob-reverse': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '25%': { transform: 'translate(-30px, 40px) scale(1.05)' },
          '50%': { transform: 'translate(25px, -30px) scale(1.1)' },
          '75%': { transform: 'translate(-15px, -20px) scale(0.95)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'particle-drift': {
          '0%': { transform: 'translateY(100vh) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(-100vh) rotate(720deg)', opacity: '0' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0, 0, 0, 0.06)',
        'glass-lg': '0 16px 48px rgba(0, 0, 0, 0.08)',
        'card': '0 4px 24px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 12px 40px rgba(0, 0, 0, 0.12)',
        'neon': '0 0 20px rgba(215, 255, 69, 0.3), 0 0 60px rgba(215, 255, 69, 0.1)',
        'neon-strong': '0 0 30px rgba(215, 255, 69, 0.5), 0 0 80px rgba(215, 255, 69, 0.2)',
        'float': '0 20px 60px rgba(0, 0, 0, 0.15)',
        'float-dark': '0 20px 60px rgba(0, 0, 0, 0.4)',
      },
    },
  },
  plugins: [],
}
