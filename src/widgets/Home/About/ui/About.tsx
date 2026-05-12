import styles from './About.module.scss';
import { tagItems, linkButtons } from '../config/config';
import { LinkButton } from '@/shared/ui/LinkButton';
import Image from 'next/image';
import aboutBg from '@/assets/images/home/about/bg.webp';
import type { TranslationsProps } from '../../types';

export const About = ({ t }: TranslationsProps) => {
  return (
    <section className={styles.about}>
      <div className={styles.aboutBg}>
        <Image
          src={aboutBg}
          alt={t('about.picAlt')}
          aria-hidden
          fill
          sizes="(max-width: 600px) 385px, (max-width: 850px) 672px, 576px"
        />
      </div>
      <div className={styles.aboutContent}>
        <h2 className={styles.aboutTitle}>{t('about.title')}</h2>
        <p className={styles.aboutDescription}>{t('about.description1')}</p>
        <p className={styles.aboutDescription}>{t('about.description2')}</p>
        <p className={styles.aboutDescription}>{t('about.description3')}</p>
        <div className={styles.aboutTags}>
          {tagItems.map((tag, i) => (
            <div
              className={`${styles.tagItem} ${styles[`tagItem${i + 1}`]}`}
              key={tag.id}
            >
              <h3 className={styles.tagTitle}>{t(tag.title)}</h3>
              <p className={`${styles.tagText} ${styles[`tagText${i + 1}`]}`}>{t(tag.text)}</p>
              <tag.Icon className={`${styles.tagIcon} ${styles[`tagIcon${i + 1}`]}`} />
            </div>
          ))}
        </div>
        <div className={styles.aboutLinkButtons}>
          {linkButtons.map((link) => (
            <LinkButton
              key={link.href}
              href={link.href}
              className={styles.aboutLinkButton}
            >
              {t(link.label)}
            </LinkButton>
          ))}
        </div>
      </div>
    </section>
  );
};
