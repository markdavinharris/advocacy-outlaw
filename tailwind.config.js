/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        outlaw: {
          red: '#8B0000',
          tan: '#D2B48C',
          black: '#1a1a1a',
        },
      },
    },
  },
  plugins: [],
}
