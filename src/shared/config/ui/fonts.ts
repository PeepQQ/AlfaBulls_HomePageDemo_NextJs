import { Montserrat } from 'next/font/google';
import localFont from 'next/font/local';

export const montserrat = Montserrat({
  subsets: ['latin', 'cyrillic'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const buyan = localFont({
  src: [
    {
      path: '../../../../public/fonts/BuyanThin.ttf',
      weight: '100',
      style: 'normal',
    },
    {
      path: '../../../../public/fonts/BuyanRegular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../../../public/fonts/BuyanBold.ttf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-buyan',
  display: 'swap',
  fallback: ['Impact', 'Arial Black', 'sans-serif'],
});
