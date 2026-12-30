/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./mentions-legales.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Mona Sans', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Palette tirée du portrait : gris studio, marine, bleu roi
        navy: { DEFAULT: '#16243A', soft: '#4A586C', deep: '#0D1830' },
        studio: '#ECEEF1',
        line: { DEFAULT: '#CDD3DB', strong: '#7A8799' },
        royal: { DEFAULT: '#1B3F94', dark: '#142F70', bright: '#3F6FE0', pale: '#DCE6FB' },
        mist: '#B7C4DA',
      },
      boxShadow: {
        // Ombres en couches, teintées marine
        soft: '0 1px 2px rgb(13 24 48 / .06), 0 4px 12px rgb(13 24 48 / .06)',
        raised: '0 1px 2px rgb(13 24 48 / .06), 0 8px 20px -4px rgb(13 24 48 / .10), 0 32px 64px -16px rgb(13 24 48 / .18)',
        screen: '0 2px 4px rgb(0 0 0 / .25), 0 16px 32px -8px rgb(0 0 0 / .4), 0 48px 80px -24px rgb(0 0 0 / .55)',
        button: 'inset 0 1px 0 rgb(255 255 255 / .22), 0 1px 2px rgb(13 24 48 / .3), 0 6px 16px -4px rgb(27 63 148 / .5)',
      },
    },
  },
  plugins: [],
}
