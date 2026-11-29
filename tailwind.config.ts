import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // Match the site-wide heading font (globals.css) so `font-serif` doesn't fall back to Apple's "New York" serif.
      fontFamily: {
        serif: ['Georgia', '"Times New Roman"', 'serif']
      },
      colors: {
        // Brand palette: teal #2AA7A1, light teal (mint) #BFEAE7, white, charcoal (ink) #333333, soft gray (cloud) #F4F6F7.
        // ink-dark, teal-text and teal-soft are darker/lighter shades of those for contrast and tints.
        ink: '#333333',
        'ink-dark': '#121A1E',
        teal: '#2AA7A1',
        'teal-text': '#247F7A',
        'teal-soft': '#EAF7F6',
        mint: '#BFEAE7',
        cloud: '#F4F6F7'
      }
    }
  },
  plugins: []
}

export default config
