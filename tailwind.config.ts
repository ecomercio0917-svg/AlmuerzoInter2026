import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Colores corporativos INTERADORNOS (del logo), usados con moderación
        rosa: { DEFAULT: "#E3268A", soft: "#FCE8F2", deep: "#B81C6E" },
        verde: { DEFAULT: "#7CC04B", soft: "#EEF7E6", deep: "#4F8A2A" },
        malva: "#B87A9E",
        // Paleta navideña sobria
        pino: { DEFAULT: "#13261D", 2: "#1B3528", 3: "#24453A" },
        oro: { DEFAULT: "#D4A843", soft: "#F3E3A6" },
        crema: "#FDFAF3",
        tinta: "#2A2328",
      },
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        sans: ["Inter", '"Segoe UI"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(42,35,40,.06), 0 8px 24px -12px rgba(42,35,40,.18)",
      },
    },
  },
  plugins: [],
} satisfies Config;
