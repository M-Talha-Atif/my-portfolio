/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        bg: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        card: 'var(--color-card-bg)',
        text: 'var(--color-text)',
        subtext: 'var(--color-subtext)',
        heading: 'var(--color-heading)',
        accent: 'var(--color-accent-solid)',
        onaccent: 'var(--color-on-accent)',
        glass: 'var(--color-surface)',
        edge: 'var(--color-border)',
        'edge-strong': 'var(--color-border-strong)',
        paper: 'var(--paper)',
        sheet: 'var(--sheet)',
        ink: 'var(--ink)',
        ink2: 'var(--ink2)',
        ink3: 'var(--ink3)',
        rule: 'var(--rule)',
        rule2: 'var(--rule2)',
      },
      // Without this Tailwind adds its stock blue as the default ring colour. Matches --accent.
      ringColor: {
        DEFAULT: '#1d6b4f',
      },
      borderRadius: {
        base: '2px',
      },
      boxShadow: {
        soft: '0 6px 20px rgba(2,6,23,0.18)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Segoe UI', 'system-ui', 'sans-serif'],
        heading: ['var(--font-serif)', 'Georgia', 'serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
