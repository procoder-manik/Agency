/** @type {import('tailwindcss').Config} */
const v = (n) => `rgb(var(--${n}) / <alpha-value>)`;
module.exports = {
  darkMode: ['class', '[data-theme="dark"]'],
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.js'],
  theme: {
    extend: {
      colors: {
        base: v('base'), surface: v('surface'), raised: v('raised'), line: v('line'),
        ink: v('ink'), body: v('body'), muted: v('muted'),
        signal: v('signal'), signal2: v('signal-2'), amber: v('amber'), good: v('good'), bad: v('bad'),
      },
      fontFamily: {
        display: ['var(--f-display, var(--font-display))', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', '"SF Mono"', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
        sans: ['var(--f-body, var(--font-body))', 'system-ui', 'sans-serif'],
      },
      maxWidth: { shell: '1360px' },
      borderRadius: { xl: '8px', '2xl': '14px', '3xl': '18px', '4xl': '22px' },
      transitionTimingFunction: { out: 'cubic-bezier(.16,1,.3,1)' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        pulseDot: { '0%,100%': { opacity: 1 }, '50%': { opacity: .35 } },
      },
      animation: { marquee: 'marquee 40s linear infinite', pulseDot: 'pulseDot 2s ease-in-out infinite' },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
