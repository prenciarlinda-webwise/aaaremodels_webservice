/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand Primary: #274A68 (Dark Blue)
        primary: {
          50: '#f0f5f9',
          100: '#d9e5ef',
          200: '#b3cade',
          300: '#8dafce',
          400: '#5a8ab3',
          500: '#3d6a8f',
          600: '#274A68',
          700: '#213f58',
          800: '#1b3448',
          900: '#152938',
        },
        // Brand Secondary: #CD5C3B (Terracotta/Orange)
        secondary: {
          50: '#fdf5f3',
          100: '#fbe8e3',
          200: '#f8d4ca',
          300: '#f2b5a5',
          400: '#e88a71',
          500: '#CD5C3B',
          600: '#b84a2d',
          700: '#9a3d25',
          800: '#7d3220',
          900: '#662a1c',
        },
        // Accent (using secondary for consistency)
        accent: {
          50: '#fdf5f3',
          100: '#fbe8e3',
          200: '#f8d4ca',
          300: '#f2b5a5',
          400: '#e88a71',
          500: '#CD5C3B',
          600: '#b84a2d',
          700: '#9a3d25',
          800: '#7d3220',
          900: '#662a1c',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
