import styles from './Social.module.scss';
import { socialItems, bgIcon } from '../config/config';
import Image from 'next/image';
import clsx from 'clsx';
import type { TranslationsProps } from '../../types';

export const Social = ({ t }: TranslationsProps) => {
  return (
    <section className={styles.social}>
      {bgIcon.map((icon) => (
        <Image
          key={icon.id}
          src={icon.picture}
          alt={t('social.pic2Alt')}
          aria-hidden
          className={clsx(styles.bgIcon, icon.className)}
        />
      ))}
      <h2 className={styles.socialTitle}>{t('social.title')}</h2>
      <div className={styles.socialContent}>
        {socialItems.map((item) => (
          <div
            className={styles.socialItem}
            key={item.id}
          >
            <div className={styles.socialItemPreviewWrapper}>
              <Image
                src={item.previewPicture}
                alt={t('social.pic1Alt')}
                aria-hidden
                fill
                className={styles.socialItemPreview}
                sizes="(max-width: 740px) 46vw, (max-width: 1200px) 30vw, 283px"
              />
            </div>
            <a
              className={clsx(styles.socialLink, item.linkClassname)}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src={item.linkIcon}
                alt={t('social.pic2Alt')}
                aria-hidden
                width={54}
                height={54}
                className={styles.socialLinkIcon}
                sizes="(max-width: 740px) 37px, (max-width: 900px) 44px, 54px"
              />
              {t('social.subscribe')}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};
