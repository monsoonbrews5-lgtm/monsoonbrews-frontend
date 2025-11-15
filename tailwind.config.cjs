module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: '#fff8f2',
          100: '#f8efe6',
          200: '#efd7cc',
          300: '#e5bfae',
          400: '#d98f64',
          500: '#c76b39',
          600: '#a9552e',
          700: '#7b3f21',
          800: '#562b17',
          900: '#3b1b0e'
        }
      },
      fontFamily: {
        display: ['"Inter"', 'system-ui', 'sans-serif']
      }
      ,
      keyframes: {
        blob: {
          '0%': { transform: 'translateY(0) scale(1)' },
          '33%': { transform: 'translateY(-12px) scale(1.05)' },
          '66%': { transform: 'translateY(6px) scale(0.95)' },
          '100%': { transform: 'translateY(0) scale(1)' }
        },
        float: {
          '0%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
          '100%': { transform: 'translateY(0)' }
        },
        'spin-slow': {
          'from': { transform: 'rotate(0deg)' },
          'to': { transform: 'rotate(360deg)' }
        },
        'bounce-slow': {
          '0%, 100%': { transform: 'translateY(-5%)' },
          '50%': { transform: 'translateY(0)' }
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' }
        }
      },
      animation: {
        blob: 'blob 6s infinite ease-in-out',
        'float': 'float 6s infinite ease-in-out',
        'spin-slow': 'spin-slow 12s linear infinite',
        'spin-reverse': 'spin-slow 15s linear infinite reverse',
        'bounce-slow': 'bounce-slow 3s ease-in-out infinite',
        'fade-up': 'fade-up 500ms ease forwards',
        'shimmer': 'shimmer 1.2s linear infinite'
      }
    }
  },
  plugins: [],
}
