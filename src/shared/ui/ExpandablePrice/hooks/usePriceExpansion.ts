'use client';

import { useRef, useState, useEffect, useCallback } from 'react';

export const usePriceExpansion = () => {
  const priceRef = useRef<HTMLElement>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const isTruncated = useCallback((): boolean => {
    if (!priceRef.current) return false;
    return priceRef.current.scrollWidth > priceRef.current.clientWidth;
  }, []);

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();

      const element = priceRef.current;
      if (!element) return;

      if (isTruncated() || isExpanded) {
        setIsExpanded((prev) => !prev);
      }
    },
    [isTruncated, isExpanded]
  );

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (priceRef.current && !priceRef.current.contains(e.target as Node)) {
        setIsExpanded(false);
      }
    };

    if (isExpanded) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isExpanded]);

  return {
    priceRef,
    isExpanded,
    handleClick,
  };
};
