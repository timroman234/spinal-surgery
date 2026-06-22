import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy:           '#0a2440',
        'deep-navy':    '#06182b',
        'hero-navy':    '#16436f',
        cyan:           '#19a3d6',
        'blue-accent':  '#1c6fb3',
        red:            '#c4362e',
        ink:            '#16242f',
        body:           '#46586a',
        'body-muted':   '#5a6b78',
        'dark-text':    '#b9c7d6',
        'dark-muted':   '#9fb1c2',
        'nav-text':     '#cdd9e4',
        'section-bg':   '#f3f6f9',
        'card-border':  '#e2e8ee',
        'chart-us':     '#9aa9b6',
        'chart-ca':     '#7d8d9b',
        'cta-text':     '#04223c',
        'deep-text':    '#22323f',
        'chart-note':   '#90a2b3',
      },
      fontFamily: {
        heading: ['var(--font-archivo)', 'sans-serif'],
        body:    ['var(--font-source-sans)', 'sans-serif'],
      },
      maxWidth: {
        content: '1128px',
        cta:     '680px',
      },
      borderRadius: {
        btn:  '6px',
        card: '10px',
        img:  '12px',
        hero: '14px',
        pill: '999px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(0,0,0,.04)',
        img:  '0 16px 38px rgba(10,36,64,.18)',
        hero: '0 20px 50px rgba(3,12,22,.45)',
        pill: '0 8px 24px rgba(10,36,64,.22)',
      },
    },
  },
  plugins: [],
}
export default config
