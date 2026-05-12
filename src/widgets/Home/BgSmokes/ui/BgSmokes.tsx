import { BgSmokeItems } from '../config/config';
import Image from 'next/image';
import styles from './BgSmokes.module.scss';
import clsx from 'clsx';

export const BgSmokes = () => {
  return BgSmokeItems.map((bgSmoke) => (
    <div
      className={clsx(styles.homeBgSmokeWrapper, bgSmoke.wrapperClassname)}
      key={bgSmoke.wrapperClassname}
    >
      <Image
        src={bgSmoke.picturePath}
        className={bgSmoke.imageClassname}
        alt=""
        aria-hidden="true"
        fill
        sizes={bgSmoke.sizes}
      />
    </div>
  ));
};
