/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#3b82f6', // Azul
          dark: '#2563eb',
          light: '#60a5fa',
        },
        secondary: {
          DEFAULT: '#10b981', // Verde (sucesso/vendas)
          dark: '#059669',
          light: '#34d399',
        },
        accent: '#f59e0b', // Laranja para destaques
      },
    },
  },
  plugins: [],
}
