import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        paper: "#f7f4ea",
        coral: "#f97360",
        teal: "#22c5b5",
        amber: "#f8b84e",
        sky: "#66b8ff"
      },
      boxShadow: {
        soft: "0 20px 80px rgba(17, 24, 39, 0.14)"
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        "fade-up": "fadeUp 700ms ease-out forwards"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" }
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
