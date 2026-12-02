/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      // Modular Design System tokens
      colors: {
        'mds-navy':       '#1B2D4F', // primary button
        'mds-side':       '#991B1B', // sidebar + mobile top bar background (AA: white 8.3:1)
        'mds-navy-hover': '#14223D',
        'mds-ink':        '#0D1729', // body text
        'mds-muted':      '#5B6577', // secondary text (AA on white and #F5F6F8)
        'mds-bg':         '#F5F6F8', // page background
        'mds-surface':    '#FFFFFF',
        'mds-border':     '#D5D9E0',
        'mds-side-text':  '#F1D5D5', // inactive sidebar label/icon (AA on mds-side: 6.0:1)
        'mds-danger':     '#B3261E',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
      },
      boxShadow: {
        // MDS card: 0 16 40 0 rgba(13,23,41,0.08)
        card: '0 16px 40px 0 rgba(13, 23, 41, 0.08)',
      },
    },
  },
  plugins: [],
}
