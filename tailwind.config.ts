import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        earth: {
          green: '#2E7D32',
          orange: '#EF6C00',
          beige: LaurenciaBeige(),
        }
      }
    }
  },
  plugins: []
} satisfies Config

function LaurenciaBeige() {
  return '#F5F0E6'
}
