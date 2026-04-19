/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        tartan: {
          50: '#f5f3ef',
          100: '#e8e2d6',
          200: '#cfc3a9',
          300: '#b09976',
          400: '#8b6f48',
          500: '#6b5435',
          600: '#523f27',
          700: '#3a2c1c',
          800: '#241a10',
          900: '#120c06',
        },
        heather: {
          500: '#6b3d6b',
          700: '#4a2c4a',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
