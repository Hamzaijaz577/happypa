/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    // Forced to always match (min-width: 1px is true on every real screen).
    // This makes every sm:/md:/lg:/xl: class in the app always active, so the
    // "desktop" layout is what always renders — the DesktopScale wrapper
    // (see src/components/DesktopScale.jsx) then shrinks that fixed-width
    // canvas down to fit narrow screens, instead of Tailwind swapping to a
    // separate mobile layout at small viewport widths.
    screens: {
      sm: '1px',
      md: '1px',
      lg: '1px',
      xl: '1px',
      '2xl': '1px',
    },
    extend: {
      colors: {
        plum: {
          DEFAULT: '#5B2A9E',
          light: '#7C4FC7',
          dark: '#3A1568',
          deep: '#21093F',
        },
        ivory: '#FBF6EF',
        blush: {
          DEFAULT: '#EA8B95',
          light: '#F6B9C0',
          soft: '#FBD9DC',
          dark: '#DE6E7B',
          deep: '#C85A6E',
        },
        mauve: '#B08FC4',
        gold: {
          DEFAULT: '#C9946B',
          light: '#E3C29A',
          dark: '#A5734C',
        },
        charcoal: '#2E2233',
        lilac: '#B79BD1',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Work Sans"', 'sans-serif'],
        script: ['"Caveat"', 'cursive'],
      },
      borderRadius: {
        organic: '63% 37% 54% 46% / 43% 41% 59% 57%',
      },
      backgroundImage: {
        'petal-radial': 'radial-gradient(circle at 50% 35%, #F6B9C0 0%, #EA8B95 55%, #DE6E7B 100%)',
        'plum-radial': 'radial-gradient(circle at 30% 20%, #7C4FC7 0%, #5B2A9E 45%, #21093F 100%)',
        'gold-line': 'linear-gradient(90deg, transparent, #C9946B, transparent)',
      },
      boxShadow: {
        premium: '0 20px 45px -15px rgba(59, 32, 99, 0.35)',
        gold: '0 8px 24px -8px rgba(201, 148, 107, 0.45)',
        card: '0 12px 30px -12px rgba(46, 34, 51, 0.18)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(var(--float-rot, 0deg))' },
          '50%': { transform: 'translateY(-14px) rotate(var(--float-rot, 0deg))' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        kenburns: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.12)' },
        },
        /* --- advanced brand-motion system, built around the lotus/petal mark --- */
        drift: {
          '0%': { transform: 'translate3d(0, -12vh, 0) rotate(var(--r0, 0deg))', opacity: '0' },
          '8%': { opacity: 'var(--peak-o, 0.5)' },
          '92%': { opacity: 'var(--peak-o, 0.5)' },
          '100%': { transform: 'translate3d(var(--x, 40px), 112vh, 0) rotate(var(--r1, 220deg))', opacity: '0' },
        },
        bloomPetal: {
          '0%': { strokeDashoffset: '1', fillOpacity: '0', transform: 'scale(0.86)', transformOrigin: '100px 140px' },
          '55%': { strokeDashoffset: '0', fillOpacity: '0' },
          '100%': { strokeDashoffset: '0', fillOpacity: '1', transform: 'scale(1)', transformOrigin: '100px 140px' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        spinSlowReverse: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        popIn: {
          '0%': { opacity: '0', transform: 'scale(0.85) translateY(10px)' },
          '60%': { opacity: '1', transform: 'scale(1.03) translateY(0)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0px 0px rgba(201,148,107,0.0)' },
          '50%': { boxShadow: '0 0 26px 4px rgba(201,148,107,0.28)' },
        },
        auroraMove: {
          '0%, 100%': { transform: 'translate(-6%, -4%) scale(1)' },
          '50%': { transform: 'translate(6%, 4%) scale(1.15)' },
        },
        auroraMoveAlt: {
          '0%, 100%': { transform: 'translate(5%, 3%) scale(1.05)' },
          '50%': { transform: 'translate(-5%, -3%) scale(0.95)' },
        },
        underlineDraw: {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        pageEnter: {
          '0%': { opacity: '0', transform: 'translateY(10px) scale(0.995)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'float-slow': 'float 11s ease-in-out infinite',
        shimmer: 'shimmer 2.6s linear infinite',
        fadeInUp: 'fadeInUp 0.7s ease-out both',
        kenburns: 'kenburns 14s ease-out infinite alternate',
        'spin-slow': 'spinSlow 26s linear infinite',
        'spin-slow-rev': 'spinSlowReverse 32s linear infinite',
        'pop-in': 'popIn 0.6s cubic-bezier(0.22,1,0.36,1) both',
        'pulse-glow': 'pulseGlow 2.8s ease-in-out infinite',
        'aurora-a': 'auroraMove 16s ease-in-out infinite',
        'aurora-b': 'auroraMoveAlt 20s ease-in-out infinite',
        'page-enter': 'pageEnter 0.5s cubic-bezier(0.22,1,0.36,1) both',
      },
    },
  },
  plugins: [],
}
