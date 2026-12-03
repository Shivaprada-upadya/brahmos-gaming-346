/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Core surfaces — deep black & charcoal
        primary: '#07080C',
        secondary: '#0E1016',
        card: '#151925',
        elevated: '#1C2230',
        // Electric red accent (controlled)
        accent: '#E63946',
        'accent-hover': '#F04A56',
        'accent-soft': 'rgba(230, 57, 70, 0.12)',
        // Text
        'text-primary': '#FFFFFF',
        'text-secondary': '#A7AEBB',
        'text-tertiary': '#6B7280',
        // Borders & overlays
        line: 'rgba(255,255,255,0.08)',
        'line-strong': 'rgba(255,255,255,0.14)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Outfit', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['3.5rem', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'display': ['2.75rem', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        'title': ['2rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }],
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '14px',
        xl: '20px',
        '2xl': '28px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(0,0,0,0.4), 0 8px 24px -12px rgba(0,0,0,0.6)',
        'card-hover': '0 2px 4px rgba(0,0,0,0.5), 0 20px 40px -16px rgba(0,0,0,0.7)',
        accent: '0 8px 30px -8px rgba(230, 57, 70, 0.5)',
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(60% 60% at 70% 20%, rgba(230,57,70,0.18) 0%, rgba(230,57,70,0) 60%)',
        'grid-faint': 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};