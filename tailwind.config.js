/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#0b0f14', 900: '#10161d', 800: '#161e27', 700: '#1e2834' },
        line: '#263140',
        fg: '#d7dee7',
        muted: '#8a97a8',
        restored: '#6fa287',
        amber: '#d9a441',
        danger: '#c25450',
        accent: '#5b8db8',
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'], mono: ['JetBrains Mono', 'ui-monospace', 'monospace'] },
    },
  },
  plugins: [],
};
