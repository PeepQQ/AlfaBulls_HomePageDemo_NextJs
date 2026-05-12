import styles from './AboutMe.module.scss';
import Image from 'next/image';
import AboutMePicture from '@/assets/images/home/aboutMe/aboutMePicture.webp';
import AboutMeBg from '@/assets/images/home/aboutMe/aboutMeBg.webp';
import { tagItems, linkButtons } from '../config/config';
import clsx from 'clsx';
import { LinkButton } from '@/shared/ui/LinkButton';
import type { TranslationsProps } from '../../types';

export const AboutMe = ({ t }: TranslationsProps) => {
  return (
    <section className={styles.aboutMe}>
      <div className={styles.aboutMeLogoBg}>
        <Image
          src={AboutMeBg}
          alt={t('aboutMe.pic1Alt')}
          aria-hidden
          fill
          sizes="(max-width: 600px) 100vw, (max-width: 670px) 456px, (max-width: 1100px) 788px, 607px"
        />
      </div>
      <h2 className={styles.aboutMeTitle}>{t('aboutMe.title')}</h2>
      <div className={styles.aboutMeContent}>
        <Image
          className={styles.aboutMePicture}
          src={AboutMePicture}
          width={676}
          height={662}
          alt={t('aboutMe.pic2Alt')}
          aria-hidden
          sizes="(max-width: 400px) 80vw, (max-width: 670px) 321px, (max-width: 1100px) 482px, 676px"
        />
        {tagItems.map((tag, i) => (
          <div
            className={clsx(styles.tagItem, `${styles[`tagItem${i + 1}`]}`)}
            key={tag.title}
          >
            <h3 className={styles.tagTitle}>{t(tag.title)}</h3>
            <p className={styles.tagText}>{t(tag.text)}</p>
          </div>
        ))}
        <div className={styles.aboutMeLinkButtons}>
          {linkButtons.map((btn, i) => (
            <LinkButton
              key={btn.href}
              variant={btn.variant}
              href={btn.href}
              className={clsx(styles.linkButton, `${styles[`linkButton${i + 1}`]}`)}
            >
              {t(btn.label)}
            </LinkButton>
          ))}
        </div>
      </div>
    </section>
  );
};
