/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
    './src/app/**/*.{js,jsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: "#FF6B55",
        "background-light": "#F3F4F6",
        "background-dark": "#0D1117",
        "surface-dark": "#161B22",
        "surface-light": "#FFFFFF",
        "text-light": "#1F2937",
        "text-dark": "#E5E7EB",
        "accent-dark": "#21262D"
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Poppins", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "0.375rem",
        'xl': '1rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(255, 107, 85, 0.3)',
      }
    },
  },
  plugins: [],
}