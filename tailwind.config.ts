import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        prisma: {
          // Acentos (mantidos do design system original)
          copper: "#a14a0d",
          "copper-light": "#c95f1a",
          "copper-soft": "#e89366",
          brown: "#5f2b19",
          "dark-brown": "#3a2a25",
          navy: "#27363f",
          "navy-soft": "#4a5d6a",
          mist: "#a0b4c6",
          "mist-light": "#c5d2dd",

          // Light surfaces (novo - tema claro)
          paper: "#fbf9f5", // background base
          cream: "#f5efe6", // bege quente
          ivory: "#fcfaf6", // mais claro
          warm: "#efe7d8", // creme quente
          stone: "#e8ddd0", // pedra clara
          ink: "#1a1614", // texto principal
          "ink-soft": "#3a322c", // texto secundário
          muted: "#6b6259", // texto auxiliar
        },
      },
      fontFamily: {
        display: ['"Yeseva One"', "serif"],
        body: ['"Josefin Sans"', "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "warm-gradient":
          "linear-gradient(135deg, #fbf9f5 0%, #f5efe6 50%, #efe7d8 100%)",
        "copper-gradient":
          "linear-gradient(135deg, #a14a0d 0%, #c95f1a 50%, #5f2b19 100%)",
        "soft-gradient":
          "radial-gradient(ellipse at 30% 30%, rgba(232,147,102,0.18) 0%, transparent 60%), radial-gradient(ellipse at 70% 70%, rgba(160,180,198,0.22) 0%, transparent 60%), linear-gradient(135deg, #fbf9f5 0%, #f5efe6 100%)",
      },
      boxShadow: {
        soft: "0 10px 40px -15px rgba(58, 50, 44, 0.18)",
        glow: "0 10px 50px -10px rgba(161, 74, 13, 0.35)",
        card: "0 1px 2px rgba(0,0,0,0.04), 0 12px 32px -12px rgba(58,50,44,0.16)",
        "card-hover": "0 1px 2px rgba(0,0,0,0.04), 0 24px 50px -16px rgba(58,50,44,0.22)",
        ring: "0 0 0 1px rgba(161,74,13,0.18), 0 12px 32px -12px rgba(161,74,13,0.18)",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out forwards",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        shimmer: "shimmer 3s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      letterSpacing: {
        widest: "0.25em",
      },
    },
  },
  plugins: [],
} satisfies Config;
