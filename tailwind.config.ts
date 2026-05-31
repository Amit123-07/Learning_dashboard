import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ['var(--font-syne)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      colors: {
        bg: {
          1: '#0a0a0f',
          2: '#111118',
          3: '#16161f',
          4: '#1c1c28',
        },
        border: '#2a2a3a',
        'text-1': '#e8e6f0',
        'text-2': '#9896b0',
        'text-3': '#5a5870',
        glow: {
          blue: '#3b82f6',
          purple: '#8b5cf6',
          teal: '#14b8a6',
          amber: '#f59e0b',
        },
      },
      borderRadius: {
        tile: '20px',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        shimmer: 'shimmer 2s linear infinite',
        'fade-up': 'fadeUp 0.5s ease forwards',
      },
    },
  },
  plugins: [],
}
export default config
