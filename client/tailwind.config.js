/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html','./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors:{
        leaf:'#2F855A',
        mint:'#68D391',
        forest:'#22543D',
        stoneGray:'#E2E8F0',
        charcoal:'#2D3748',
        danger:'#FF0000'
      }
    },
  },
  plugins: [],
}

