import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type buttonVariants = 'primary' | 'secondary' | 'danger';
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children?: ReactNode;
  text?: string;
  variant?: buttonVariants;
  isFullWidth?: boolean;
  iconRight?: React.ReactNode;
  iconLeft?: React.ReactNode;
}
