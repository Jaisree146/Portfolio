/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        void: 'rgb(var(--bg-void-rgb) / <alpha-value>)',
        deep: 'rgb(var(--bg-deep-rgb) / <alpha-value>)',
        surface: 'rgb(var(--bg-surface-rgb) / <alpha-value>)',
        glass: 'rgb(var(--bg-glass-rgb) / <alpha-value>)',
        ink: {
          DEFAULT: 'rgb(var(--text-primary-rgb) / <alpha-value>)',
          secondary: 'rgb(var(--text-secondary-rgb) / <alpha-value>)',
          muted: 'rgb(var(--text-muted-rgb) / <alpha-value>)',
        },
        line: {
          DEFAULT: 'var(--border-subtle)',
          strong: 'var(--border-strong)',
        },
        violet: {
          core: '#8b5cf6',
          glow: '#a78bfa',
          dim: '#4c1d95',
        },
        azure: {
          core: '#38bdf8',
          glow: '#7dd3fc',
          electric: '#22d3ee',
        },
        emerald: {
          signal: '#34d399',
        },
        amber: {
          signal: '#fbbf24',
        },
        rose: {
          signal: '#fb7185',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        panel: '0 24px 60px -24px rgba(2, 1, 10, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
        glow: '0 0 40px -12px rgba(139, 92, 246, 0.45)',
        'glow-azure': '0 0 36px -12px rgba(56, 189, 248, 0.45)',
      },
      backgroundImage: {
        'radial-cosmos':
          'radial-gradient(ellipse 80% 55% at 50% -10%, rgba(109, 40, 217, 0.22), transparent 65%), radial-gradient(ellipse 60% 50% at 85% 25%, rgba(14, 165, 233, 0.12), transparent 60%), radial-gradient(ellipse 55% 45% at 15% 75%, rgba(88, 28, 135, 0.14), transparent 65%)',
      },
      animation: {
        'orbit-slow': 'spin 36s linear infinite',
        'orbit-reverse': 'spin 48s linear infinite reverse',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
        'float-slow': 'floatSlow 7s ease-in-out infinite',
      },
      keyframes: {
        pulseSoft: {
          '0%, 100%': { opacity: '0.65', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.04)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
