import { INTERNAL_LINKS, EXTERNAL_LINKS } from '@/shared/config';
import type { buttonVariants } from '@/shared/ui/Button';

export const tagItems = [
  {
    title: 'aboutMe.tagItem1Title',
    text: 'aboutMe.tagItem1Text',
  },
  {
    title: 'aboutMe.tagItem2Title',
    text: 'aboutMe.tagItem2Text',
  },
  {
    title: 'aboutMe.tagItem3Title',
    text: 'aboutMe.tagItem3Text',
  },
  {
    title: 'aboutMe.tagItem4Title',
    text: 'aboutMe.tagItem4Text',
  },
  {
    title: 'aboutMe.tagItem5Title',
    text: 'aboutMe.tagItem5Text',
  },
  {
    title: 'aboutMe.tagItem6Title',
    text: 'aboutMe.tagItem6Text',
  },
];

export const linkButtons = [
  {
    label: 'aboutMe.catalog',
    variant: 'primary' as buttonVariants,
    href: INTERNAL_LINKS.catalog,
  },
  {
    label: 'aboutMe.puppies',
    variant: 'secondary' as buttonVariants,
    href: EXTERNAL_LINKS.puppies,
  },
];
