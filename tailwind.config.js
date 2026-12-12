/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        base: "#05091A",
        surface: "#0C1229",
        card: "#111827",
        border: "#1E2D4A",
        accent: "#3B82F6",
        "accent-glow": "#60A5FA",
        amber: "#F59E0B",
        success: "#10B981",
        danger: "#EF4444",
        muted: "#64748B",
        "text-primary": "#F1F5F9",
        "text-secondary": "#94A3B8",
      },
      boxShadow: {
        glow: "0 0 24px rgba(59,130,246,0.15)",
        "glow-amber": "0 0 24px rgba(245,158,11,0.2)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-in": "fadeIn 0.5s ease forwards",
        "slide-up": "slideUp 0.4s ease forwards",
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: "translateY(16px)" }, to: { opacity: 1, transform: "translateY(0)" } },
      },
    },
  },
  plugins: [],
}
