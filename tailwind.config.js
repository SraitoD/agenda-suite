/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        pastel: {
          50: 'rgb(var(--pastel-50))',
          100: 'rgb(var(--pastel-100))',
          200: 'rgb(var(--pastel-200))',
          300: 'rgb(var(--pastel-300))',
          400: 'rgb(var(--pastel-400))',
          500: 'rgb(var(--pastel-500))',
          600: 'rgb(var(--pastel-600))',
          700: 'rgb(var(--pastel-700))',
          800: 'rgb(var(--pastel-800))',
          900: 'rgb(var(--pastel-900))',
        },
      },
    },
  },
  darkMode: "class",
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/typography")],
}
