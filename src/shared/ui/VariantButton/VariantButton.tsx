import clsx from 'clsx';
import styles from './VariantButton.module.scss';
import type { ButtonHTMLAttributes } from 'react';

interface VariantButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  text?: string;
  className?: string;
  activeClassName?: string;
  isActive?: boolean;
  isDefaultSize?: boolean;
}

export const VariantButton = ({ text, isActive, isDefaultSize = true, className, activeClassName, ...props }: VariantButtonProps) => {
  return (
    <button
      className={clsx(styles.variant, className, isActive && styles.variant__active, isActive && activeClassName, isDefaultSize && styles.defaultSize)}
      {...props}
    >
      {text}
    </button>
  );
};
