import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        '3xl': '0 10px 25px rgba(0, 0, 0, 0.3)', // Ombre personnalisée
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        brown: {
          700: '#8B4513', // couleur marron personnalisée
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
