'use client';

import { useState, type ReactNode } from 'react';
import styles from './ProductCard.module.scss';
import { VariantButton, Draggable, ExpandablePrice } from '@/shared/ui';
import Image from 'next/image';
import type { ProductData, ProductVariant } from '@/entities/product';
import { useTranslations } from 'next-intl';
import type { ProductCardClasses } from '../config/types';
import clsx from 'clsx';

interface ProductCardProps {
  product: ProductData;
  children?: ReactNode;
  classes?: ProductCardClasses;
  imageSizes?: string;
}

export const ProductCard = ({ product, children, classes, imageSizes }: ProductCardProps) => {
  const t = useTranslations('product');

  const variants: ProductVariant[] = product.variants || [];
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(variants[0] || null);

  const price = selectedVariant?.price || 0;
  const oldPrice = selectedVariant?.oldprice || 0;
  const imageSrc = selectedVariant?.image;
  const currency = 'RUB';

  const handleVariantClick = (variant: ProductVariant) => {
    setSelectedVariant(variant);
  };

  if (variants.length === 0) {
    return null;
  }

  return (
    <div className={clsx(styles.card, classes?.card)}>
      {/* Фото варианта */}
      <div className={clsx(styles.imageWrapper, classes?.imageWrapper)}>
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={product.name}
            title={product.name}
            className={clsx(styles.image, classes?.image)}
            fill
            quality={75}
            style={{ objectFit: 'cover' }}
            sizes={imageSizes ?? '(max-width: 540px) 158px, 265px'}
          />
        ) : (
          <div className={clsx(styles.placeholder, classes?.placeholder)}>
            <span className={clsx(styles.placeholderText, classes?.placeholderText)}>{t('noImage')}</span>
          </div>
        )}
      </div>

      {/* Название товара */}
      <div className={clsx(styles.title, classes?.title)}>{product.name}</div>

      {/* Кнопки переключения вариантов */}
      <Draggable className={clsx(styles.variantsWrapper, classes?.variantsWrapper, 'no-swipe')}>
        {variants.map((variant) => (
          <VariantButton
            key={variant.id}
            text={variant.weight}
            isActive={selectedVariant?.id === variant.id}
            onClick={() => handleVariantClick(variant)}
            className={classes?.variantButton}
            activeClassName={classes?.variantButtonActive}
          />
        ))}
      </Draggable>

      {/* Цена */}
      <div className={clsx(styles.priceWrapper, classes?.priceWrapper)}>
        <ExpandablePrice
          price={price}
          priceType="current"
          currency={currency}
          className={clsx(styles.price, classes?.price)}
        />

        {oldPrice > 0 && (
          <ExpandablePrice
            price={oldPrice}
            priceType="old"
            currency={currency}
            className={clsx(styles.price, classes?.price)}
          />
        )}
      </div>

      {/* Кнопки для взаимодействия */}
      {children}
    </div>
  );
};
