import type { Config } from 'tailwindcss';

/** Colours resolve to CSS variables, so one set of class names serves both themes. */
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: v('bg'), 2: v('bg2'), 3: v('bg3') },
        sand: v('fg'),
        line: { DEFAULT: v('line'), 2: v('line2') },
        card: v('card'),
        hover: v('hover'),
        clay: { DEFAULT: v('clay'), 600: v('clay2') },
        leaf: { DEFAULT: v('leaf'), 600: v('leaf') },
        sky: { DEFAULT: v('sky'), 600: v('sky') },
      },
      fontFamily: { sans: ['var(--font-sans)'] },
      maxWidth: { content: '74rem' },
      boxShadow: {
        card: '0 1px 2px rgb(var(--shadow) / 0.05), 0 8px 24px -12px rgb(var(--shadow) / 0.18)',
        lift: '0 2px 6px rgb(var(--shadow) / 0.07), 0 18px 40px -16px rgb(var(--shadow) / 0.28)',
      },
      keyframes: {
        rise: { from: { opacity: '0', transform: 'translateY(10px)' }, to: { opacity: '1', transform: 'none' } },
      },
    },
  },
  plugins: [],
};
export default config;
