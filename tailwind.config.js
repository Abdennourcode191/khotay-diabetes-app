/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: "#f4f9fb",
        surface: "#ffffff",
        "surface-soft": "#e3eeff",
        mint: "#e6f4f4",
        "accent-warm": "#ffd786",
        "text-primary": "#173a63",
        "text-secondary": "#4d657c",
        border: "#d5e3ed",
        action: "#2563eb",
        "action-link": "#1d54cb",
        outline: "#748ca2",
        disabled: "#eaf0f5",
        danger: "#a33f3f",

      },
      fontFamily: {
        tajawal: ["Tajawal_400Regular"],
        "tajawal-medium": ["Tajawal_500Medium"],
        "tajawal-bold": ["Tajawal_700Bold"],
        "tajawal-extrabold": ["Tajawal_800ExtraBold"],
      },
      fontSize: {
        display: ["44px", "52px"],
        value: ["36px", "42px"],
        title: ["28px", "36px"],
        heading: ["22px", "30px"],
        label: ["16px", "22px"],
        body: ["16px", "24px"],
        small: ["14px", "20px"],
        caption: ["12px", "18px"],
      },
    },
  },
  plugins: [],
};