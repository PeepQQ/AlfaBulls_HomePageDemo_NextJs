'use client';
import { Button } from '../Button';
import { useRouter } from '@/i18n/navigation';
import type { ButtonProps } from '../Button/types';

type LinkButtonProps = ButtonProps & {
  href: string;
};

export const LinkButton = ({ href, children, ...rest }: LinkButtonProps) => {
  const router = useRouter();

  return (
    <Button
      onClick={() => {
        if (href.startsWith('http://') || href.startsWith('https://')) {
          window.location.href = href;
          return;
        }
        router.push(href);
      }}
      {...rest}
    >
      {children}
    </Button>
  );
};
