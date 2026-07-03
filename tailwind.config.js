/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        cream: '#FFF8F1',
        beige: '#F3E8DC',
        blush: '#F8D7DD',
        sage: '#C9D7C4',
        lavender: '#D8D3F2',
        ink: '#3F3A3A',
        muted: '#7A7272',
        line: '#E9DED6',
        gold: '#D8B878',
      },
      boxShadow: {
        soft: '0 10px 40px rgba(94, 76, 66, 0.10)',
        glow: '0 0 0 1px rgba(255,255,255,0.65), 0 12px 40px rgba(220, 185, 182, 0.22)',
      },
      backgroundImage: {
        floral: 'radial-gradient(circle at top left, rgba(248,215,221,0.55), transparent 32%), radial-gradient(circle at top right, rgba(216,211,242,0.55), transparent 28%), radial-gradient(circle at bottom left, rgba(201,215,196,0.42), transparent 30%), linear-gradient(180deg, #FFF8F1 0%, #FBF4EC 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(2deg)' },
        },
        drift: {
          '0%, 100%': { transform: 'translateX(0px)' },
          '50%': { transform: 'translateX(10px)' },
        },
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(18px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        drift: 'drift 8s ease-in-out infinite',
        fadeUp: 'fadeUp .7s ease-out both',
      },
    },
  },
  plugins: [],
};
