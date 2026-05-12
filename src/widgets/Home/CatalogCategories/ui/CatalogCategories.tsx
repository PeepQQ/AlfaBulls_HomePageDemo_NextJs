import { catalogCategoryItems } from '../config/config';
import styles from './CatalogCategories.module.scss';
import { LinkButton } from '@/shared/ui/LinkButton';
import Image from 'next/image';
import clsx from 'clsx';
import type { TranslationsProps } from '../../types';

export const CatalogCategories = ({ t }: TranslationsProps) => {
  return (
    <div className={styles.catalogCategories}>
      {catalogCategoryItems.map((item, i) => (
        <div
          key={item.label}
          className={styles.catalogCategory}
        >
          <div className={styles.catalogCategoryContent}>
            <h2 className={styles.catalogCategoryTitle}>{t(item.label)}</h2>
            <LinkButton
              href={item.href}
              className={styles.catalogCategoryLink}
            >
              {t('catalogCategories.linkLabel')}
            </LinkButton>
          </div>
          <div className={clsx(styles.catalogCategoryImageWrapper, styles[`catalogCategoryImageWrapper${i + 1}`])}>
            <Image
              src={item.picturePath}
              alt={t('catalogCategories.picAlt')}
              aria-hidden="true"
              fill
              sizes={item.sizes}
            />
          </div>
        </div>
      ))}
    </div>
  );
};
