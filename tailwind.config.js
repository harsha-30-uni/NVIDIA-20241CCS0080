/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#090909",
        cardBg: "rgba(255, 255, 255, 0.05)",
        gold: {
          DEFAULT: "#FFD54F",
          hover: "#FFE082",
          dark: "#F5B041",
        },
        accentRed: {
          DEFAULT: "#E50914",
          hover: "#F40F1E",
        },
        accentGreen: {
          DEFAULT: "#22C55E",
          hover: "#4ADE80",
        },
      },
      borderRadius: {
        'card': '20px',
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      animation: {
        'fade-up': 'fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-glow': 'pulseGlow 2s infinite ease-in-out',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', boxShadow: '0 0 15px rgba(255, 213, 79, 0.2)' },
          '50%': { opacity: '1', boxShadow: '0 0 30px rgba(255, 213, 79, 0.4)' },
        }
      }
    },
  },
  plugins: [],
}
