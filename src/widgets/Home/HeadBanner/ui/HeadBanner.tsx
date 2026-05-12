import styles from './HeadBanner.module.scss';
import Image from 'next/image';
import Paw from '@/assets/images/home/Paw.webp';
import HeadBannerImage from '@/assets/images/home/headBanner/bannerPicture.webp';
import LinkTgImage from '@/assets/images/home/headBanner/linkTg.webp';
import { bannerLinks } from '../config/config';
import { LinkButton } from '@/shared/ui/LinkButton';
import { SOCIAL_LINKS } from '@/shared/config';
import type { TranslationsProps } from '../../types';

export const HeadBanner = ({ t }: TranslationsProps) => {
  return (
    <section className={styles.headBanner}>
      <div className={styles.headBannerContent}>
        <span className={styles.headBannerTitle}>
          {t('headBanner.title1')}{' '}
          <span className={styles.pawWrapper}>
            <Image
              src={Paw}
              alt={t('headBanner.pic3Alt')}
              aria-hidden="true"
              fill
              sizes="(max-width: 440px) 46px, (max-width: 768px) 52px, 70px"
            />
          </span>
          {t('headBanner.title2')}
        </span>
        <h1 className={styles.headBannerDescription}>{t('headBanner.description')}</h1>
        <div className={styles.headBannerLinks}>
          {bannerLinks.map((link) => (
            <LinkButton
              href={link.href}
              key={link.label}
              variant={link.variant}
              className={styles.headerBannerLink}
            >
              {t(link.label)}
            </LinkButton>
          ))}
        </div>
      </div>
      <div className={styles.headBannerImageWrapper}>
        <a
          className={styles.linkTg}
          href={SOCIAL_LINKS.telegram}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src={LinkTgImage}
            alt={t('headBanner.pic2Alt')}
            width={135}
            height={80}
            aria-hidden
            sizes="(max-width: 480px) 100px, (max-width: 600px) 130px, (max-width: 1100px) 100px, 135px"
          />
          <p className={styles.linkTgText}>{t('headBanner.linkTg')}</p>
        </a>
        <Image
          src={HeadBannerImage}
          alt={t('headBanner.pic1Alt')}
          width={632}
          height={588}
          loading="eager"
          priority
          aria-hidden
          sizes="
            (max-width: 600px) 115vw,
            (max-width: 768px) 410px,
            (max-width: 900px) 450px,
            (max-width: 1100px) 550px,
            632px
          "
        />
      </div>
    </section>
  );
};
