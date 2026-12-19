/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // white / black / grays read CSS variables so the desktop light mode (lamp pull chain) can flip them
        white: 'rgb(var(--c-white) / <alpha-value>)',
        black: 'rgb(var(--c-black) / <alpha-value>)',
        gray: {
          300: 'rgb(var(--c-gray-300) / <alpha-value>)',
          400: 'rgb(var(--c-gray-400) / <alpha-value>)',
          500: 'rgb(var(--c-gray-500) / <alpha-value>)',
          700: 'rgb(var(--c-gray-700) / <alpha-value>)',
        },
        'neon-blue': 'hsl(var(--neon-blue) / <alpha-value>)',
        'neon-purple': 'hsl(var(--neon-purple) / <alpha-value>)',
        'neon-green': 'hsl(var(--neon-green) / <alpha-value>)',
        'tech-dark': 'hsl(var(--tech-dark) / <alpha-value>)',
        'dark-slate': 'hsl(var(--dark-slate) / <alpha-value>)',
        'light-gray': 'hsl(var(--light-gray) / <alpha-value>)',
        // Blog: light editorial palette, deliberately separate from the neon portfolio
        paper: { DEFAULT: '#F7F7FC', deep: '#EEF0FA' },
        ink: { DEFAULT: '#0F172A', soft: '#475569', faint: '#5B687C' },
        rule: '#E2E8F0',
        accent: { DEFAULT: '#4338CA', soft: '#EEF2FF' },
      },
      borderColor: {
        DEFAULT: 'hsl(var(--border))',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        // headings (class name kept for compatibility)
        exo: ['"Inter Tight"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        serif: ['Newsreader', 'Georgia', 'serif'],
        ui: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: 'none',
        'glow-intense': 'none',
        'glow-purple': 'none',
      },
      backgroundImage: {
        'radial-gradient': 'none',
      },
    },
  },
  plugins: [],
}