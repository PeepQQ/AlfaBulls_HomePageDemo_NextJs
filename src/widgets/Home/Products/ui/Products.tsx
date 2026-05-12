'use client';
import { ProductCard } from '@/shared/ui';
import type { ProductData } from '@/entities/product';
import styles from './products.module.scss';
import { useTranslations } from 'next-intl';
import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import { ScrollArrowIcon } from '@/assets/icons';
import clsx from 'clsx';
import { LinkButton } from '@/shared/ui/LinkButton';
import { EXTERNAL_LINKS } from '@/shared/config';

interface ProductsProps {
  titleLabel: string;
  products: ProductData[];
}

export const Products = ({ titleLabel, products }: ProductsProps) => {
  const t = useTranslations('home.products');
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className={styles.products}>
      <div className={styles.productsHead}>
        <h2 className={styles.productsTitle}>{t(titleLabel)}</h2>
        <div className={styles.swiperButtons}>
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            area-label={t('slidePrev')}
            className={clsx(styles.swiperButton, styles.swiperButtonPrev)}
          >
            <ScrollArrowIcon />
          </button>

          <button
            onClick={() => swiperRef.current?.slideNext()}
            area-label={t('slideNext')}
            className={clsx(styles.swiperButton, styles.swiperButtonNext)}
          >
            <ScrollArrowIcon />
          </button>
        </div>
      </div>
      <div className={styles.productsSwiper}>
        <Swiper
          breakpoints={{
            320: {
              spaceBetween: 8,
            },

            600: {
              spaceBetween: 18,
            },

            1100: {
              spaceBetween: 20,
            },
          }}
          loop
          noSwipingClass="swiper-no-swiping"
          slidesPerView={3}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
        >
          {products.map((item) => (
            <SwiperSlide
              key={item.id}
              className={styles.productsSwiperSlide}
            >
              <ProductCard
                product={item}
                classes={{
                  card: styles.card,
                  title: styles.cardTitle,
                  variantsWrapper: clsx(styles.cardVariantsWrapper, 'swiper-no-swiping'),
                  variantButton: styles.cradVariantButton,
                  price: styles.cardPrice,
                  priceWrapper: styles.priceWrapper,
                  imageWrapper: styles.cardImageWrapper,
                }}
                imageSizes="(max-width: 370px) 43vw, (max-width: 450px) 40vw, (max-width: 500px) 32vw, (max-width: 600px) 27vw, (max-width: 700px) 50vw, (max-width: 800px) 40vw, (max-width: 1000px) 35vw, (max-width: 1100px) 30vw, 27vw"
              >
                <LinkButton
                  isFullWidth
                  className={styles.addToBasketButton}
                  href={`${EXTERNAL_LINKS.catalog}/product/${item.slug}`}
                >
                  {t('addToBasket')}
                </LinkButton>
              </ProductCard>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};
