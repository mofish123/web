/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: { extend: { colors: { primary: 'var(--color-primary)', accent: 'var(--color-accent)', surface: 'var(--color-surface)' }, maxWidth: { content: '1280px' } } },
  plugins: []
}
