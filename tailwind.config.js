/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ink: "#160a20", pd: "#2C123D", p: "#4B176B", v: "#7135A0", gold: "#D6A044", lav: "#F3ECF7", iv: "#FFFFFF" },
      fontFamily: { display: ["var(--f-body)", "system-ui", "sans-serif"], sans: ["var(--f-body)", "system-ui", "sans-serif"], serif: ["var(--f-body)", "system-ui", "sans-serif"] },
      animation: { spotlight: "spotlight 2s ease .75s 1 forwards", scroll: "scroll 40s linear infinite" },
      keyframes: {
        spotlight: { "0%": { opacity: 0, transform: "translate(-72%,-62%) scale(0.5)" }, "100%": { opacity: 1, transform: "translate(-50%,-40%) scale(1)" } },
        scroll: { to: { transform: "translate(calc(-50% - 0.5rem))" } },
      },
    },
  },
  plugins: [],
};
