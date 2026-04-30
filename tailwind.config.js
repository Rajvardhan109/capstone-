/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        mono: ['"Share Tech Mono"', 'monospace'],
        display: ['"Orbitron"', 'monospace'],
        body: ['"Rajdhani"', 'sans-serif'],
      },
      colors: {
        cyber: {
          bg: '#030712',
          surface: '#0d1117',
          card: '#111827',
          border: '#1f2937',
          green: '#00ff88',
          red: '#ff2d55',
          yellow: '#ffd60a',
          blue: '#00b4ff',
          muted: '#6b7280',
          text: '#e5e7eb',
        },
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          from: { textShadow: '0 0 10px #00ff88, 0 0 20px #00ff88' },
          to: { textShadow: '0 0 20px #00ff88, 0 0 40px #00ff88, 0 0 60px #00ff88' },
        },
      },
      boxShadow: {
        'neon-green': '0 0 10px #00ff8844, 0 0 30px #00ff8822',
        'neon-red': '0 0 10px #ff2d5544, 0 0 30px #ff2d5522',
        'neon-blue': '0 0 10px #00b4ff44, 0 0 30px #00b4ff22',
      },
    },
  },
  plugins: [],
}
