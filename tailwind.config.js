/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: '#2F5D5A',
        'teal-deep': '#1F3F3D',
        ochre: '#D9B363',
        alabaster: '#F6F3EC',
        mist: '#DCE8E4',
        ink: '#17302E',
        line: '#CFD8D3',
      },
      fontFamily: {
        heading: ['"Bricolage Grotesque Variable"', 'sans-serif'],
        body: ['"Figtree Variable"', 'sans-serif'],
        hindi: ['"Noto Sans Devanagari Variable"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
