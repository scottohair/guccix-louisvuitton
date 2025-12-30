import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Louis Vuitton-inspired colors
        'lv-brown': '#4A3728',
        'lv-tan': '#D4A574',
        'lv-cream': '#F5E6D3',
        'lv-gold': '#A87E52',
        'lv-black': '#1A1A1A',
        'lv-red': '#E51932',
        'lv-navy': '#002244',
        // Gucci accents
        'gucci-gold': '#C9A961',
        'gucci-green': '#006B3F',
        'gucci-red': '#C41E3A',
        'gucci-black': '#000000',
        'impact-orange': '#A87E52', // LV gold as accent
      },
      fontFamily: {
        display: ['Futura', 'Avenir Next', 'Montserrat', 'system-ui', 'sans-serif'],
        body: ['Didot', 'Playfair Display', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'lv-pattern': "url('/lv-pattern.svg')",
        'lv-gradient': 'linear-gradient(135deg, #4A3728 0%, #D4A574 100%)',
      },
    },
  },
  plugins: [],
}

export default config
