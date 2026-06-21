import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2185D5',
        secondary: '#3A4750',
        tertiary: '#303841',
        light: '#F3F3F3',
        dark: '#000000',
        white: '#FFFFFF',
      },
    },
  },
  plugins: [],
}

export default config
