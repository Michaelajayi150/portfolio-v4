/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#090B0E",
        darkSlate: "#131822",
        electricBlue: "#00C8FF",
        neonRose: "#FF3D9A",
        offWhite: "#F4F4F5",
        mutedGrey: "#94A3B8",
        // Semantic theme-aware tokens
        canvas: "var(--bg-canvas)",
        surface: "var(--bg-surface)",
        surface2: "var(--bg-surface-2)",
        footerBg: "var(--bg-footer)",
        borderSubtle: "var(--border-subtle)",
        borderStrong: "var(--border-strong)",
        ink: "var(--text-primary)",
        inkSecondary: "var(--text-secondary)",
        inkMuted: "var(--text-muted)",
        accent: "var(--accent-primary)",
        accentAmber: "var(--accent-amber)",
        accentRose: "var(--accent-rose)",
        btnPrimaryBg: "var(--btn-primary-bg)",
        btnPrimaryText: "var(--btn-primary-text)",
        btnPrimaryHover: "var(--btn-primary-hover-bg)",
        chipBg: "var(--chip-bg)",
        chipText: "var(--chip-text)",
        chipBorder: "var(--chip-border)",
      },
      fontFamily: {
        display: ['Archivo', 'sans-serif'],
        body: ['Inter Tight', 'Inter', 'sans-serif'],
        code: ['JetBrains Mono', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.05em',
        architectural: '-0.04em',
      }
    },
  },
  plugins: [],
}
