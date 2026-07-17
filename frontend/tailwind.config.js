/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0D12",
          950: "#07080B",
        },
        surface: {
          DEFAULT: "#14161D",
          raised: "#1B1E27",
          hover: "#20232E",
        },
        line: "#262A35",
        ink2: "#8A90A2",
        signal: {
          DEFAULT: "#F5A623",
          dim: "#B87A17",
          soft: "rgba(245,166,35,0.12)",
        },
        teal: {
          DEFAULT: "#2DD4BF",
          soft: "rgba(45,212,191,0.12)",
        },
        ok: "#34D399",
        bad: "#F87171",
        info: "#60A5FA",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      boxShadow: {
        panel: "0 1px 0 0 rgba(255,255,255,0.03) inset, 0 8px 24px -12px rgba(0,0,0,0.6)",
        glow: "0 0 0 1px rgba(245,166,35,0.25), 0 0 24px -4px rgba(245,166,35,0.35)",
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "28px 28px",
      },
    },
  },
  plugins: [],
};
