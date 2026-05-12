import type { StaticImageData } from 'next/image';
import HeadSmoke from '@/assets/images/home/smokes/HeadSmoke.webp';
import HeadSmokeMobile from '@/assets/images/home/smokes/HeadSmokeMobile.webp';
import styles from '../ui/BgSmokes.module.scss';

export type BgSmoke = {
  picturePath: StaticImageData;
  wrapperClassname: string;
  imageClassname: string;
  sizes: string;
};

export const BgSmokeItems: BgSmoke[] = [
  {
    picturePath: HeadSmoke,
    wrapperClassname: styles.headSmokeWrapper,
    imageClassname: styles.headSmokeImage,
    sizes: '100vw',
  },
  {
    picturePath: HeadSmokeMobile,
    wrapperClassname: styles.headSmokeMobileWrapper,
    imageClassname: styles.headSmokeMobileImage,
    sizes: '100vw',
  },
];
