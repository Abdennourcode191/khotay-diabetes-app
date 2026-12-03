/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
        colors: {
    primary: "#2563eb",
    splash: "#195be8",
    ink: "#173a63",
    muted: "#536b87",
    canvas: "#f7faff",
    soft: "#e3eeff",
    error: "#a43f3f",
    line: "#d3dfee",
    "accent-soft": "#a9c8f0",
    "accent-warm": "#ffd786",
  },
  fontFamily: {
    tajawal: ["Tajawal_400Regular"],
    "tajawal-medium": ["Tajawal_500Medium"],
    "tajawal-bold": ["Tajawal_700Bold"],
  },
    },
  },
  plugins: [],
};