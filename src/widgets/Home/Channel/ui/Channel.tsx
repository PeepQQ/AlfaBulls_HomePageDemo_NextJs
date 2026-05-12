import styles from './Channel.module.scss';
import YoutubeIcon from '@/assets/images/social/youtube.webp';
import Image from 'next/image';
import ChannelPreview from '@/assets/images/home/channel/channelPreview.webp';
import ChannelPreview2 from '@/assets/images/home/channel/channelPreview2.webp';
import { SOCIAL_LINKS } from '@/shared/config';
import { videoPreviewItems, bgIcons } from '../config/config';
import type { TranslationsProps } from '../../types';
import clsx from 'clsx';

export const Channel = ({ t }: TranslationsProps) => {
  return (
    <section className={styles.channel}>
      {bgIcons.map((icon) => (
        <Image
          key={icon.id}
          src={icon.picture}
          alt={t('channel.pic3Alt')}
          aria-hidden
          className={clsx(styles.bgIcon, icon.className)}
        />
      ))}
      <h2 className={styles.channelTitle}>
        {t('channel.title1')}
        <span className={styles.youtubeIcon}>
          <Image
            src={YoutubeIcon}
            alt={t('channel.pic3Alt')}
            aria-hidden
            fill
            sizes="(max-width: 700px) 45px, 59px"
          />
        </span>
        {t('channel.title2')}
      </h2>
      <div className={styles.channelContent}>
        <div className={styles.channelPreview}>
          <Image
            src={ChannelPreview}
            alt={t('channel.pic1Alt')}
            aria-hidden
            fill
            sizes="(max-width: 600px) 96vw, (max-width: 700pv) 92vw, (max-width: 1250px) 64vw, 824px"
          />
        </div>
        <div className={styles.channelPreview2}>
          <Image
            src={ChannelPreview2}
            alt={t('channel.pic1Alt')}
            aria-hidden
            fill
            sizes="91vw"
          />
        </div>
        <div className={styles.subscribe}>
          <div className={styles.subscribeTexts}>
            <h3 className={styles.subscribeTitle}>{t('channel.subscribeTitle')}</h3>
            <p className={styles.subscribeText}>
              {t('channel.subscribeText')}
              <span className={styles.subscribeText2}>{t('channel.subscribeText2')}</span>
            </p>
          </div>
          <a
            className={styles.subscribeLink}
            href={SOCIAL_LINKS.youtube}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className={styles.subscribeLinkIcon}>
              <Image
                src={YoutubeIcon}
                alt={t('channel.pic3Alt')}
                aria-hidden
                sizes="(max-width: 700px) 40px, (max-width: 1100px) 64px, 54px"
              />
            </span>
            {t('channel.subscribeLink')}
          </a>
        </div>
        <div className={styles.videoPreviews}>
          {videoPreviewItems.map((item) => (
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              key={item.href}
              className={styles.videoPreview}
              aria-label={t('channel.ariaLabelVideoLink')}
            >
              <Image
                src={item.picture}
                alt={t('channel.pic2Alt')}
                aria-hidden
                fill
                sizes="(max-width: 700px) 46vw, (max-width: 1250px) 30vw, 386px"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
