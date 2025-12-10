import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: '#1e3c72',
          50: '#E8F2FF',
          100: '#C7D9F2',
          200: '#90B4E0',
          300: '#5A8FCD',
          400: '#3a6bb8',
          500: '#1e3c72',
          600: '#1a3361',
          700: '#162a50',
          800: '#12213f',
          900: '#0e182e',
        },
        secondary: {
          DEFAULT: '#2a5298',
          50: '#E8F0FA',
          100: '#C2D6F0',
          200: '#8BB0E0',
          300: '#5489D0',
          400: '#3d6ac0',
          500: '#2a5298',
          600: '#24467f',
          700: '#1e3a66',
          800: '#182e4d',
          900: '#122234',
        },
        accent: {
          DEFAULT: '#7e8ba3',
          50: '#F5F7FA',
          100: '#E6EBF2',
          200: '#CCD4E4',
          300: '#B3BDD6',
          400: '#9aa6c8',
          500: '#7e8ba3',
          600: '#6b7890',
          700: '#58657d',
          800: '#45526a',
          900: '#323f57',
        },
        glass: {
          light: 'rgba(255, 255, 255, 0.06)',
          dark: 'rgba(0, 0, 0, 0.06)',
          border: {
            light: 'rgba(255, 255, 255, 0.08)',
            dark: 'rgba(0, 0, 0, 0.08)',
          },
        },

        // Added border color so `border-border` is valid
        border: {
          DEFAULT: 'rgba(255, 255, 255, 0.08)',
          light: 'rgba(255, 255, 255, 0.08)',
          dark: 'rgba(0, 0, 0, 0.08)',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '40px',
        '3xl': '48px',
      },
      backdropBlur: {
        xs: '2px',
        '3xl': '64px',
      },
      animation: {
        gradient: 'gradient 8s ease infinite',
        float: 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'fade-up': 'fadeUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center',
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center',
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '120': '30rem',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.15)',
        'glass-dark': '0 8px 32px 0 rgba(0, 0, 0, 0.2)',
        'glow': '0 0 40px rgba(30, 60, 114, 0.3)',
      },
    },
  },
}

export default config
