/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        headerNavy: '#0A2563',
        brandRoyal: '#0047AB',
        brandNavyDeep: '#041133',
        brandOrange: '#EA580C',
        brandOrangeHover: '#C2410C',
        brandGold: '#F59E0B',
        corpBlack: '#000000',
        corpText: '#111827',
        corpGrey: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
        },
        corpGreen: {
          50: '#FFF7ED',
          100: '#FFEDD5',
          500: '#F97316',
          600: '#EA580C',
          700: '#C2410C',
          800: '#9A3412',
        }
      },
      fontFamily: {
        sans: ['Calibri', 'Carlito', 'Candara', 'Segoe UI', 'Arial', 'sans-serif'],
        mono: ['Consolas', 'Courier New', 'monospace'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};