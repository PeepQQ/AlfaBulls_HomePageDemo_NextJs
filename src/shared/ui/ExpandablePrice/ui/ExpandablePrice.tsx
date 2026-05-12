'use client';

import React from 'react';
import { usePriceExpansion } from '../hooks/usePriceExpansion';
import styles from './ExpandablePrice.module.scss';

export const formatPrice = (value: string | number, locale: string, currency: string) => {
  return new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
    style: 'currency',
    currency,
  }).format(Number(value));
};

export interface ExpandablePriceProps {
  price: string | number;
  className?: string;
  priceType?: 'current' | 'old' | 'discount';
  currency?: string;
}

export const ExpandablePrice = ({ price, className = '', priceType = 'current', currency = 'RUB' }: ExpandablePriceProps) => {
  const { priceRef, isExpanded, handleClick } = usePriceExpansion();

  const priceTypeClass = priceType === 'old' ? styles.oldPrice : priceType === 'discount' ? styles.discountPrice : '';

  return (
    <span
      ref={priceRef as React.RefObject<HTMLSpanElement>}
      className={`${styles.price} ${className} ${priceTypeClass} ${isExpanded ? styles.isFull : ''}`}
      onClick={handleClick}
    >
      {formatPrice(price, 'ru', currency)}
    </span>
  );
};
