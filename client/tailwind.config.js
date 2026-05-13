/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Original colors
        primary: {
          DEFAULT: '#004ac6', // Updated to match new theme
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4F46E5', // Used in Home
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
        'background-light': '#F8FAFC',
        'background-dark': '#0F172A',
        
        // New theme colors
        "on-primary-container": "#eeefff",
        "surface-variant": "#e1e2ed",
        "primary-fixed": "#dbe1ff",
        "background": "#faf8ff",
        "on-background": "#191b23",
        "secondary-fixed": "#c9e6ff",
        "error": "#ba1a1a",
        "on-secondary": "#ffffff",
        "surface-container-highest": "#e1e2ed",
        "primary-fixed-dim": "#b4c5ff",
        "tertiary-fixed-dim": "#ffb596",
        "on-tertiary-container": "#ffede6",
        "tertiary": "#943700",
        "on-tertiary-fixed-variant": "#7d2d00",
        "error-container": "#ffdad6",
        "on-tertiary-fixed": "#360f00",
        "inverse-primary": "#b4c5ff",
        "secondary-fixed-dim": "#89ceff",
        "on-secondary-container": "#004666",
        "on-error": "#ffffff",
        "tertiary-fixed": "#ffdbcd",
        "surface-dim": "#d9d9e5",
        "secondary": "#006591",
        "primary-container": "#2563eb",
        "on-surface": "#191b23",
        "tertiary-container": "#bc4800",
        "on-error-container": "#93000a",
        "outline": "#737686",
        "on-secondary-fixed-variant": "#004c6e",
        "secondary-container": "#39b8fd",
        "on-surface-variant": "#434655",
        "inverse-surface": "#2e3039",
        "surface-tint": "#0053db",
        "inverse-on-surface": "#f0f0fb",
        "surface-container-high": "#e7e7f3",
        "on-primary-fixed": "#00174b",
        "on-primary-fixed-variant": "#003ea8",
        "on-tertiary": "#ffffff",
        "on-secondary-fixed": "#001e2f",
        "surface-container": "#ededf9",
        "outline-variant": "#c3c6d7",
        "surface": "#faf8ff",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f3f3fe",
        "surface-bright": "#faf8ff"
      },
      spacing: {
        "margin-desktop": "40px",
        "margin-mobile": "16px",
        "section-gap": "80px",
        "unit": "8px",
        "gutter": "24px",
      },
      maxWidth: {
        "container-max-width": "1200px"
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        "body-lg": ["Inter"],
        "label-sm": ["Inter"],
        "body-md": ["Inter"],
        "card-title": ["Inter"],
        "hero-heading-mobile": ["Inter"],
        "hero-heading": ["Inter"],
        "section-heading": ["Inter"]
      },
      fontSize: {
        "body-lg": ["18px", {"lineHeight": "1.6", "fontWeight": "400"}],
        "label-sm": ["14px", {"lineHeight": "1.2", "letterSpacing": "0.01em", "fontWeight": "500"}],
        "body-md": ["16px", {"lineHeight": "1.5", "fontWeight": "400"}],
        "card-title": ["20px", {"lineHeight": "1.4", "fontWeight": "600"}],
        "hero-heading-mobile": ["32px", {"lineHeight": "1.2", "fontWeight": "700"}],
        "hero-heading": ["48px", {"lineHeight": "1.2", "letterSpacing": "-0.02em", "fontWeight": "700"}],
        "section-heading": ["32px", {"lineHeight": "1.3", "letterSpacing": "-0.01em", "fontWeight": "600"}]
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
        'full': '9999px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'bounce-slow': 'bounce 3s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
