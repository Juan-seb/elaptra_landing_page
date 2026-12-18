// Every color is a CSS variable written by src/theme/theme.js, so the whole page re-themes
// from two brand colors. The default Tailwind palette is REPLACED on purpose: classes such as
// bg-blue-500, text-white or text-gray-600 do not exist in this project.
const v = (name) => `var(--${name})`

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      canvas: v('bg'),
      surface: v('surface'),
      'surface-alt': v('surface-alt'),
      'surface-tint': v('surface-tint'),
      line: v('border'),
      'line-strong': v('border-strong'),
      ink: v('text'),
      muted: v('text-muted'),
      primary: v('primary'),
      'on-primary': v('on-primary'),
      accent: v('accent'),
      'accent-soft': v('accent-soft'),
      'accent-ink': v('accent-text'),
      'on-accent': v('on-accent'),
      btn: v('btn-bg'),
      'btn-ink': v('btn-fg'),
      focus: v('focus'),
      danger: v('danger'),
      'dark-bg': v('dark-bg'),
      'dark-surface': v('dark-surface'),
      'dark-line': v('dark-border'),
      'dark-ink': v('dark-text'),
      'dark-muted': v('dark-muted'),
      'accent-on-dark': v('accent-on-dark'),
      'hero-glow': v('hero-glow'),
    },
    fontFamily: {
      head: ['Sora', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      body: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
    },
    fontSize: {
      xs: ['0.75rem', { lineHeight: '1.2' }],
      sm: ['0.875rem', { lineHeight: '1.5' }],
      base: ['1rem', { lineHeight: '1.6' }],
      lg: ['1.125rem', { lineHeight: '1.5' }],
      xl: ['1.25rem', { lineHeight: '1.4' }],
      '2xl': ['1.5rem', { lineHeight: '1.3' }],
      price: ['1.5rem', { lineHeight: '1.2' }],
      lead: ['clamp(1.0625rem, 1rem + 0.4vw, 1.25rem)', { lineHeight: '1.55' }],
      h3: ['clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem)', { lineHeight: '1.25' }],
      h2: ['clamp(1.75rem, 1.2rem + 2vw, 2.75rem)', { lineHeight: '1.15', letterSpacing: '-0.015em' }],
      h1: ['clamp(2.25rem, 1.4rem + 3.6vw, 4rem)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
    },
    borderRadius: {
      none: '0',
      DEFAULT: '8px',
      sm: '8px',
      md: '14px',
      lg: '22px',
      pill: '999px',
      full: '9999px',
    },
    boxShadow: {
      none: 'none',
      DEFAULT: '0 2px 8px rgba(var(--shadow-rgb), 0.08)',
      sm: '0 2px 8px rgba(var(--shadow-rgb), 0.08)',
      md: '0 10px 30px rgba(var(--shadow-rgb), 0.12)',
    },
    extend: {
      maxWidth: { container: '1120px' },
      spacing: { gutter: 'clamp(20px, 5vw, 40px)', section: 'clamp(64px, 8vw, 120px)' },
      letterSpacing: { logo: '0.06em' },
    },
  },
  plugins: [],
}
