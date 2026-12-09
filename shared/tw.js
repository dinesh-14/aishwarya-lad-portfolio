// Shared Tailwind CDN config: brand palette + fonts from the content doc.
tailwind.config = {
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#17243A', 900: '#0E1726', 800: '#132033', 700: '#1E2E48', 600: '#2A3D5C' },
        ivory: { DEFAULT: '#F7F5F0', 200: '#EFEBE2', 300: '#E6E0D3' },
        teal: { DEFAULT: '#168C85', 300: '#5FC3BC', 700: '#0F6762' },
        coral: { DEFAULT: '#D98270', 300: '#EBB1A4', 700: '#B65F4E' },
      },
      fontFamily: {
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['"DM Serif Display"', 'Georgia', 'serif'],
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        sweep: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        blink: { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.25 } },
        beat: { '0%,100%': { transform: 'scale(1)' }, '15%': { transform: 'scale(1.25)' }, '30%': { transform: 'scale(1)' } },
        stamp: { '0%': { transform: 'scale(1.6) rotate(-14deg)', opacity: 0 }, '100%': { transform: 'scale(1) rotate(-8deg)', opacity: 1 } },
        indicator: { '0%,30%': { backgroundColor: '#D98270' }, '60%,100%': { backgroundColor: '#17243A' } },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        sweep: 'sweep 14s linear infinite',
        'sweep-fast': 'sweep 7s linear infinite',
        blink: 'blink 1.4s ease-in-out infinite',
        beat: 'beat 1.1s ease-in-out infinite',
        stamp: 'stamp .45s cubic-bezier(.2,1.4,.4,1) both',
        indicator: 'indicator 4s ease-in-out infinite alternate',
      },
    },
  },
};
