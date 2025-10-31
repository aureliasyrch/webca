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
        "pixel-light-pink": "#FF5F9E", // Saya perbaiki typo 'ff5fge'
      },
      fontFamily: {
        // Kita akan membuat 'font-pixel' sebagai class
        pixel: ["var(--font-pixel)", "cursive"],
      },
      boxShadow: {
        "pixel-sm": "4px 4px 0px 0px rgba(0,0,0,1)",
        "pixel-lg": "6px 6px 0px 0px rgba(0,0,0,1)",
        "pixel-glow": "0 0 20px #E90064, 0 0 40px #E90064",
      },
    },
  },
  plugins: [],
} satisfies Config;
