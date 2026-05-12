import type { buttonVariants } from '@/shared/ui/Button';
import { EXTERNAL_LINKS } from '@/shared/config';

export const bannerLinks = [
  {
    label: 'headBanner.catalogLink',
    variant: 'primary' as buttonVariants,
    href: EXTERNAL_LINKS.catalog,
  },
  {
    label: 'headBanner.puppiesLink',
    variant: 'secondary' as buttonVariants,
    href: EXTERNAL_LINKS.puppies,
  },
];
