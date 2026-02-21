/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      brand: {
        DEFAULT: "rgb(var(--color-brand) / <alpha-value>)",
        light: "rgb(var(--color-brand-light) / <alpha-value>)",
        dark: "rgb(var(--color-brand-dark) / <alpha-value>)",
      },
      surface: {
        DEFAULT: "rgb(var(--color-surface) / <alpha-value>)",
        raised: "rgb(var(--color-surface-raised) / <alpha-value>)",
        overlay: "rgb(var(--color-surface-overlay) / <alpha-value>)",
      },
      text: {
        primary: "rgb(var(--color-text-primary) / <alpha-value>)",
        secondary: "rgb(var(--color-text-secondary) / <alpha-value>)",
        inverse: "rgb(var(--color-text-inverse) / <alpha-value>)",
        placeholder: "rgb(var(--color-text-placeholder) / <alpha-value>)",
      },
      error: {
        DEFAULT: "rgb(var(--color-error) / <alpha-value>)",
        subtle: "rgb(var(--color-error-subtle) / <alpha-value>)",
      },
      success: {
        DEFAULT: "rgb(var(--color-success) / <alpha-value>)",
      },
      border: {
        DEFAULT: "rgb(var(--color-border) / <alpha-value>)",
        focus: "rgb(var(--color-border-focus) / <alpha-value>)",
      },
    },
    fontFamily: {
      sans: ["System"],
      mono: ["Courier"],
    },
    extend: {
      borderRadius: {
        token: "12px",
        pill: "9999px",
      },
      spacing: {
        "input-y": "14px",
        "input-x": "16px",
        "section-gap": "24px",
        "screen-pad": "20px",
      },
    },
  },
  plugins: [
    ({ addBase }) =>
      addBase({
        ":root": {
          "--color-brand": "99 102 241",
          "--color-brand-light": "165 180 252",
          "--color-brand-dark": "67 56 202",
          "--color-surface": "250 250 250",
          "--color-surface-raised": "255 255 255",
          "--color-surface-overlay": "229 229 229",
          "--color-text-primary": "23 23 23",
          "--color-text-secondary": "115 115 115",
          "--color-text-inverse": "255 255 255",
          "--color-text-placeholder": "163 163 163",
          "--color-error": "239 68 68",
          "--color-error-subtle": "254 226 226",
          "--color-success": "34 197 94",
          "--color-border": "229 229 229",
          "--color-border-focus": "99 102 241",
        },
      }),
  ],
};
