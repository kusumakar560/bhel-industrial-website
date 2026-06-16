/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    container: {
      center: true,
      padding: '1rem',
    },
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        primary: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primary-foreground)',
        },
        secondary: {
          DEFAULT: 'var(--secondary)',
          foreground: 'var(--secondary-foreground)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accent-foreground)',
        },
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },
        card: {
          DEFAULT: 'var(--card)',
          foreground: 'var(--card-foreground)',
        },
        border: 'var(--border)',
        input: 'var(--input)',
        ring: 'var(--ring)',
        // Brand tokens
        'sky-blue': 'var(--sky-blue)',
        'enterprise-blue': 'var(--enterprise-blue)',
        'ice-blue': 'var(--ice-blue)',
        'deep-navy': 'var(--deep-navy)',
        'navy-mid': 'var(--navy-mid)',
        'slate-text': 'var(--slate-text)',
        'steel-grey': 'var(--steel-grey)',
        'light-grey': 'var(--light-grey)',
        silver: 'var(--silver)',
        'tech-cyan': 'var(--tech-cyan)',
        'success-green': 'var(--success-green)',
        'off-white': 'var(--off-white)',
      },
      borderRadius: {
        sm: 'calc(var(--radius) - 4px)',
        md: 'var(--radius)',
        lg: 'calc(var(--radius) + 4px)',
        xl: 'calc(var(--radius) + 8px)',
        '2xl': 'calc(var(--radius) + 16px)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'sans-serif'],
        display: ['var(--font-sans)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-enterprise': 'linear-gradient(135deg, #0EA5E9 0%, #38BDF8 50%, #06B6D4 100%)',
        'gradient-navy': 'linear-gradient(135deg, #0F172A 0%, #0C1A3A 50%, #0F1F4A 100%)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};