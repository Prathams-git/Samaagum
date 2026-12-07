/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        background: 'var(--background)',
        surface: {
          DEFAULT: 'var(--surface)',
          raised: 'var(--surface-raised)',
        },
        border: {
          DEFAULT: 'var(--border)',
          strong: 'var(--border-strong)',
        },
        foreground: 'var(--foreground)',
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          soft: 'var(--accent-soft)',
          glow: 'var(--accent-glow)',
          foreground: 'var(--background)',
        },
        success: 'var(--success)',
        danger: 'var(--danger)',
        // Semantic aliases for existing components/pages
        primary: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--background)',
        },
        secondary: {
          DEFAULT: 'var(--surface-raised)',
          foreground: 'var(--foreground)',
        },
        destructive: {
          DEFAULT: 'var(--danger)',
          foreground: 'var(--background)',
        },
        card: {
          DEFAULT: 'var(--surface)',
          foreground: 'var(--foreground)',
        },
        input: 'var(--border)',
        ring: 'var(--accent)',
      },
      borderRadius: {
        card: '20px',
        tile: '14px',
        input: '12px',
        pill: '9999px',
      },
      boxShadow: {
        card: 'inset 0 1px 0 rgba(255, 255, 255, 0.04), 0 20px 50px -24px rgba(0, 0, 0, 0.85)',
        'accent-glow': '0 0 28px -4px var(--accent-glow), 0 10px 24px -8px var(--accent-glow)',
      },
    },
  },
  plugins: [],
};
