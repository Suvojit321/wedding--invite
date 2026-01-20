/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Indian Wedding Color Palette
      colors: {
        gold: {
          50: '#fdfbf7',
          100: '#f9f3e3',
          200: '#f0e4c4',
          300: '#e5d19d',
          400: '#d4b56b',
          500: '#c9a54b',
          600: '#b8913f',
          700: '#997436',
          800: '#7c5d31',
          900: '#664d2b',
        },
        rose: {
          50: '#fff5f5',
          100: '#ffe3e3',
          200: '#ffc9c9',
          300: '#ffa8a8',
          400: '#ff8787',
          500: '#ff6b6b',
          600: '#fa5252',
          700: '#f03e3e',
          800: '#e03131',
          900: '#c92a2a',
        },
        cream: '#faf8f5',
        ivory: '#fffef9',
        maroon: '#800020',
        burgundy: '#722F37',
      },
      // Elegant Wedding Fonts
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Cormorant Garamond"', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
      // Custom Animations
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'sparkle': 'sparkle 2s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(5deg)' },
        },
        sparkle: {
          '0%, 100%': { opacity: 0.4, transform: 'scale(0.8)' },
          '50%': { opacity: 1, transform: 'scale(1.2)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: 1, transform: 'scale(1)' },
          '50%': { opacity: 0.9, transform: 'scale(1.02)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      // Custom Box Shadows
      boxShadow: {
        'elegant': '0 10px 40px -10px rgba(0, 0, 0, 0.1)',
        'card': '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
        'glow': '0 0 40px rgba(201, 165, 75, 0.3)',
      },
      // Background Gradients
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-wedding': 'linear-gradient(135deg, #faf8f5 0%, #fff5f5 50%, #fdfbf7 100%)',
      },
    },
  },
  plugins: [],
}
