export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        anton: ['Anton', 'Impact', 'sans-serif'],
        bebas: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        archivo: ['Archivo', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        ink: '#0d0b0a', charcoal: '#1c1917', tomato: '#e63b2e', ember: '#e8741f',
        gold: '#f5b82e', cream: '#fbf1dc', burgundy: '#4a0f1c',
      },
    },
  },
  plugins: [],
}
