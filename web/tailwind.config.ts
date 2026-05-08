import type { Config } from "tailwindcss";
import sharedConfig from "@repo/ui/tailwind.config";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  presets: [sharedConfig],
  theme: {
    extend: {
      colors: {
        github: {
          bg: "#0d1117",
          border: "#30363d",
          text: "#c9d1d9",
          muted: "#8b949e",
          accent: "#58a6ff",
          btn: "#21262d",
          "btn-hover": "#30363d",
          success: "#238636",
          danger: "#da3633",
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
