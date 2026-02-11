/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        soc: {
          bg: '#0a0e17',
          card: '#0d1220',
          'card-hover': '#111828',
          border: '#1a2540',
          cyan: '#00e5ff',
          green: '#00ff88',
          red: '#ff3366',
          orange: '#ff9933',
          yellow: '#ffd700',
          purple: '#b266ff',
          text: '#e0e8f0',
          'text-dim': '#7a8ba8',
          'text-muted': '#4a5568',
        },
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Space Grotesk', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
