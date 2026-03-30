import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          50: "#e0f9ff",
          100: "#b3f0ff",
          200: "#66e0ff",
          300: "#00ccff",
          400: "#00b3e6",
          500: "#0099cc",
          600: "#007aaa",
          700: "#005c88",
          800: "#003d66",
          900: "#001f33",
        },
        neon: {
          cyan: "#00f5ff",
          blue: "#0066ff",
          purple: "#7c3aed",
          green: "#00ff88",
        },
        dark: {
          900: "#020408",
          800: "#050d14",
          700: "#0a1628",
          600: "#0f1f3d",
          500: "#162952",
        },
      },
      fontFamily: {
        sans: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      animation: {
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "scan": "scan 4s linear infinite",
        "text-shimmer": "textShimmer 3s linear infinite",
        "border-glow": "borderGlow 2s ease-in-out infinite",
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "grid-move": "gridMove 20s linear infinite",
      },
      keyframes: {
        glowPulse: {
          "0%, 100%": { opacity: "0.6", filter: "blur(60px)" },
          "50%": { opacity: "1", filter: "blur(40px)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100vh)" },
        },
        textShimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        borderGlow: {
          "0%, 100%": { borderColor: "rgba(0, 245, 255, 0.3)" },
          "50%": { borderColor: "rgba(0, 245, 255, 0.8)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        gridMove: {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(60px)" },
        },
      },
      backgroundImage: {
        "cyber-gradient": "linear-gradient(135deg, #020408 0%, #050d14 50%, #020408 100%)",
        "neon-gradient": "linear-gradient(90deg, #00f5ff, #0066ff, #7c3aed, #00f5ff)",
        "card-gradient": "linear-gradient(135deg, rgba(0,245,255,0.05) 0%, rgba(0,102,255,0.05) 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
