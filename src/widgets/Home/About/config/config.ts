import { HeadIcon1 } from '@/assets/icons/about/headIcon1';
import { HeadIcon2 } from '@/assets/icons/about/headIcon2';
import { HeadIcon3 } from '@/assets/icons/about/headIcon3';
import { HeadIcon4 } from '@/assets/icons/about/headIcon4';
import { INTERNAL_LINKS } from '@/shared/config';

export const tagItems = [
  {
    id: 1,
    title: 'about.tagItem1Title',
    text: 'about.tagItem1Text',
    Icon: HeadIcon1,
  },
  {
    id: 2,
    title: 'about.tagItem2Title',
    text: 'about.tagItem2Text',
    Icon: HeadIcon2,
  },
  {
    id: 3,
    title: 'about.tagItem3Title',
    text: 'about.tagItem3Text',
    Icon: HeadIcon3,
  },
  {
    id: 4,
    title: 'about.tagItem4Title',
    text: 'about.tagItem4Text',
    Icon: HeadIcon4,
  },
];

export const linkButtons = [
  {
    label: 'about.aboutStoreLinkButton',
    href: INTERNAL_LINKS.aboutStore,
  },
  {
    label: 'about.aboutNurseryLinkButton',
    href: INTERNAL_LINKS.aboutNursery,
  },
];
