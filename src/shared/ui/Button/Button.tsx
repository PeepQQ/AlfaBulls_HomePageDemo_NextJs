import clsx from 'clsx';
import styles from './Button.module.scss';
import type { ButtonProps } from './types';

export const Button = ({ children, text, variant = 'primary', isFullWidth, className, iconLeft, iconRight, ...props }: ButtonProps) => {
  return (
    <button
      className={clsx(
        className,
        styles.button,
        {
          [styles.button__fullWidth]: isFullWidth,
          [styles.button__primary]: variant === 'primary',
          [styles.button__secondary]: variant === 'secondary',
          [styles.button__danger]: variant === 'danger',
        }
      )}
      {...props}
    >
      {children ? (
        children
      ) : (
        <>
          {iconLeft && iconLeft}
          {text}
          {iconRight && iconRight}
        </>
      )}
    </button>
  );
};
