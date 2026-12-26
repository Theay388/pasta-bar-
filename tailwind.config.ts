import type { Config } from 'tailwindcss';
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: { DEFAULT: '#173D2C', deep: '#0F2B1F', soft: '#2A5240' },
        olive: { DEFAULT: '#6E7A4C', light: '#A7B08A' },
        orange: { DEFAULT: '#E87532', deep: '#B8551A', soft: '#F7C9A6', wash: '#FCEBDD' },
        terracotta: '#B9603F',
        cream: { DEFAULT: '#F7F1E5', deep: '#EFE5D2', card: '#FCF8F0' },
        charcoal: '#25251F',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(37,37,31,.04), 0 12px 32px -12px rgba(37,37,31,.18)',
        lift: '0 2px 4px rgba(37,37,31,.05), 0 24px 48px -16px rgba(23,61,44,.30)',
      },
      borderRadius: { xl2: '1.25rem' },
    },
  },
  plugins: [],
} satisfies Config;
