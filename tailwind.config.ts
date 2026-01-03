import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Brand colors
        'brand-white': '#FFFFFF',
        'brand-black': '#0A0A0B',
        'brand-accent': '#007EA7',
        
        // Grey scale
        'grey-100': '#F6F7F8',
        'grey-200': '#E9EBEE',
        'grey-300': '#D7DBE0',
        'grey-400': '#B8BEC6',
        'grey-500': '#9099A4',
        'grey-600': '#6A7480',
        'grey-700': '#4A525B',
        'grey-800': '#2F353B',
        'grey-900': '#171A1D',
        
        // Signal colors
        success: '#00A870',
        warning: '#FFB400',
        error: '#D0021B',
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
      },
      fontSize: {
        // Typography scale from design system
        'display-xl': ['56px', { lineHeight: '64px', letterSpacing: '-0.01em', fontWeight: '700' }],
        'display-l': ['48px', { lineHeight: '56px', letterSpacing: '-0.01em', fontWeight: '700' }],
        'display-m': ['36px', { lineHeight: '44px', letterSpacing: '-0.005em', fontWeight: '600' }],
        'headline-l': ['28px', { lineHeight: '36px', fontWeight: '600' }],
        'headline-m': ['24px', { lineHeight: '32px', fontWeight: '600' }],
        'headline-s': ['20px', { lineHeight: '28px', fontWeight: '600' }],
        'body-l': ['18px', { lineHeight: '28px', fontWeight: '400' }],
        'body-m': ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'body-s': ['14px', { lineHeight: '20px', fontWeight: '400' }],
        caption: ['12px', { lineHeight: '16px', fontWeight: '400' }],
      },
      spacing: {
        // Base 4px spacing scale
        0: '0',
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        6: '24px',
        8: '32px',
        12: '48px',
        16: '64px',
      },
      borderRadius: {
        // Border radius scale from design system
        none: '0',
        xs: '2px',
        sm: '6px',
        md: '10px',
        lg: '14px',
        pill: '999px',
      },
      boxShadow: {
        // Elevation levels
        elevation0: 'none',
        elevation1: '0 1px 2px rgba(0,0,0,0.06)',
        elevation2: '0 2px 6px rgba(0,0,0,0.10)',
        elevation3: '0 4px 12px rgba(0,0,0,0.12)',
        elevation4: '0 8px 24px rgba(0,0,0,0.16)',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
