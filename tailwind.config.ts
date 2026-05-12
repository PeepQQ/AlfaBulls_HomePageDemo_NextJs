import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    screens: {
      mobile: { max: '600px' },
      tablet: { max: '1000px' },
      desktop: '1001px',
    },
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
      },
      fontFamily: {
        sans: ['var(--font-montserrat)', 'system-ui', 'sans-serif'],
        montserrat: ['var(--font-montserrat)', 'system-ui', 'sans-serif'],
        buyan: ['var(--font-buyan)', 'Impact', 'Arial Black', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
