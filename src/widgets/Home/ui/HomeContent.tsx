import { HeadBanner, CatalogCategories, About, DogTraning, AboutMe, Channel, Social, Products } from '@/widgets/Home';
import styles from './HomeContent.module.scss';
import clsx from 'clsx';
import type { Translator } from '../types';
import type { ProductData } from '@/entities/product';

interface HomeContentProps {
  t: Translator;
  newsProducts: ProductData[];
  hitsProducts: ProductData[];
}

export const HomeContent = ({ t, newsProducts, hitsProducts }: HomeContentProps) => {
  return (
    <div className={styles.homeWrapper}>
      <div className={clsx(styles.homeContent, 'container')}>
        <HeadBanner t={t} />
        <CatalogCategories t={t} />
        {newsProducts.length > 0 && (
          <div className={styles.newsWrapper}>
            <Products
              products={newsProducts}
              titleLabel="newsTitle"
            />
          </div>
        )}
        {hitsProducts.length > 0 && (
          <div className={styles.hitsWrapper}>
            <Products
              products={hitsProducts}
              titleLabel="hitsTitle"
            />
          </div>
        )}
        <About t={t} />
        <DogTraning t={t} />
        <AboutMe t={t} />
        <Channel t={t} />
        <Social t={t} />
      </div>
    </div>
  );
};
