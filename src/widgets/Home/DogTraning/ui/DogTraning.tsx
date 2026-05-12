import styles from './DogTraning.module.scss';
import { tagItems } from '../config/config';
import phonesPicture from '@/assets/images/home/dogTraning/phonesPicture.webp';
import Image from 'next/image';
import { LinkButton } from '@/shared/ui/LinkButton';
import { INTERNAL_LINKS } from '@/shared/config';
import type { TranslationsProps } from '../../types';

export const DogTraning = ({ t }: TranslationsProps) => {
  return (
    <section className={styles.dogTraning}>
      <h2 className={styles.dogTraningTitleMobile}>{t('title')}</h2>
      <div className={styles.dogTraningPicture}>
        <Image
          src={phonesPicture}
          alt={t('dogTraning.picAlt')}
          aria-hidden
          fill
          sizes="(max-width: 1100px) 372px, 530px"
        />
      </div>
      <div className={styles.dogTraningContent}>
        <h2 className={styles.dogTraningTitle}>{t('dogTraning.title')}</h2>
        <div className={styles.dogTraningTags}>
          {tagItems.map((tag) => (
            <div
              className={styles.tagItem}
              key={tag.id}
            >
              <h3 className={styles.tagTitle}>{t(tag.title)}</h3>
              <p className={styles.tagText}>{t(tag.text)}</p>
            </div>
          ))}
        </div>
        <div className={styles.subscribe}>
          <LinkButton
            className={styles.subscribeLink}
            href={INTERNAL_LINKS.courses}
            isFullWidth
          >
            {t('dogTraning.subscribe')}
          </LinkButton>
          <p className={styles.subscriptionText}>{t('dogTraning.subscriptionText')}</p>
        </div>
      </div>
    </section>
  );
};
