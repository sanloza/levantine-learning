import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        phase: {
          1: "#7F77DD",
          2: "#1D9E75",
          3: "#378ADD",
          4: "#EF9F27",
        },
      },
    },
  },
  plugins: [],
};

export default config;
