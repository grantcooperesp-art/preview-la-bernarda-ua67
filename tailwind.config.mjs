/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        sand: '#F5E6D3',
        ocean: '#1B4F5A',
        'ocean-dark': '#0F2F36',
        cream: '#FDFBF7',
        terracotta: '#C44536',
        'dark-slate': '#1A2628',
        gold: '#C9A961',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
