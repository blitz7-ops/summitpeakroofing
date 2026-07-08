/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#0F172A",   // Slate 900
          secondary: "#2563EB", // Blue 600
          accent: "#F59E0B",    // Amber 500
          bg: "#F8FAFC",        // Slate 50
          dark: "#0b0f19",      // Premium Dark Footer
          slateLight: "#E2E8F0" // Slate 200
        }
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Outfit", "sans-serif"]
      },
      boxShadow: {
        'premium': '0 10px 30px -10px rgba(15, 23, 42, 0.05)',
        'premium-hover': '0 20px 40px -15px rgba(15, 23, 42, 0.1)',
        'glow': '0 0 20px rgba(37, 99, 235, 0.15)',
        'accent-glow': '0 0 20px rgba(245, 158, 11, 0.25)'
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)'
      }
    },
  },
  plugins: [],
}
