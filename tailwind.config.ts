import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "pixel-dark-blue": "#060047",
        "pixel-dark-pink": "#B3005E",
        "pixel-medium-pink": "#E90064",
        "pixel-light-pink": "#FF5F9E",
      },
      fontFamily: {
        pixel: ["var(--font-pixel)", "cursive"],
      },
      boxShadow: {
        "pixel-sm": "4px 4px 0px 0px rgba(0,0,0,1)",
        "pixel-lg": "6px 6px 0px 0px rgba(0,0,0,1)",
        "pixel-glow": "0 0 20px #E90064, 0 0 40px #E90064",
      },

      animation: {
        "pulse-glow": "pulse-glow 4s ease-in-out infinite",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": {
            borderColor: "#E90064", // pixel-medium-pink
            boxShadow: "0 0 20px #E90064", // shadow-pixel-glow
          },
          "50%": {
            borderColor: "#FF5F9E", // pixel-light-pink
            boxShadow: "0 0 35px 10px #E90064", // Glow lebih besar
          },
        },
      },
      // --- AKHIR TAMBAHAN ---
    },
  },
  plugins: [],
} satisfies Config;
