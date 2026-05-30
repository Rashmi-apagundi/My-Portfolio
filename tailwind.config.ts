import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas:   '#FFFFFF',
        ink:      '#0A0A0A',
        'ink-muted': '#333333',
        sage:     '#D81B60',
        'sage-faint': '#F0A9C166',
        stone:    '#D6D0C4',
        'stone-dark': '#7A756D',
        cream:    '#F5F0E6',
      },
      fontFamily: {
        display: ['var(--font-cormorant)', 'serif'],
        body:    ['var(--font-dm-sans)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
