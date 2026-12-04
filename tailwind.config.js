/** @type {import('tailwindcss').Config} */
// "Obsidian & Champagne" design system (shared with PRD Generator and Scheduling Agent).
// `zinc` is a warm ramp (ivory paper in light mode, obsidian in dark) and `indigo` is champagne.
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        zinc: {
          50: '#FBF9F4', 100: '#F3EFE6', 200: '#E6E0D3', 300: '#CFC8B9', 400: '#9C978C', 500: '#75716A',
          600: '#57544E', 700: '#3A3936', 800: '#24252A', 900: '#16171C', 950: '#0A0B0E',
        },
        indigo: {
          50: '#FBF6EA', 100: '#F5EBD0', 200: '#EBD9A8', 300: '#E3C98B', 400: '#D6B670',
          500: '#B08A3E', 600: '#9C7420', 700: '#7D5D1C', 800: '#5A4419', 900: '#3A2C10',
        },
      },
    },
  },
  plugins: [],
}
