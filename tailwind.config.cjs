module.exports = {
  content: [
    "./src/**/*.{ts,tsx,js,jsx,mdx}",
    "./app/**/*.{ts,tsx,js,jsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          500: '#7C3AED', // purple
          600: '#6B21A8'
        },
        accent: '#E11D48' // magenta/pink accent
      },
      backdropBlur: {
        xs: '2px'
      }
    }
  },
  plugins: []
}
