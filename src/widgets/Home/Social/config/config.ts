import VkPreview from '@/assets/images/home/social/vk.webp';
import DzenPreview from '@/assets/images/home/social/dzen.webp';
import InstagramPreview from '@/assets/images/home/social/instagram.webp';
import TiktokPreview from '@/assets/images/home/social/tiktok.webp';
import VkIcon from '@/assets/images/social/vk.webp';
import DzenIcon from '@/assets/images/social/dzen.webp';
import InstagramIcon from '@/assets/images/social/instagram.webp';
import TiktokIcon from '@/assets/images/social/tiktok.webp';

import { SOCIAL_LINKS } from '@/shared/config';
import styles from '../ui/Social.module.scss';

export const socialItems = [
  {
    id: 1,
    previewPicture: VkPreview,
    linkIcon: VkIcon,
    href: SOCIAL_LINKS.vk,
    linkClassname: styles.linkVk,
  },
  {
    id: 2,
    previewPicture: DzenPreview,
    linkIcon: DzenIcon,
    href: SOCIAL_LINKS.dzen,
    linkClassname: styles.linkDzen,
  },
  {
    id: 3,
    previewPicture: InstagramPreview,
    linkIcon: InstagramIcon,
    href: SOCIAL_LINKS.instagram,
    linkClassname: styles.linkInstagram,
  },
  {
    id: 4,
    previewPicture: TiktokPreview,
    linkIcon: TiktokIcon,
    href: SOCIAL_LINKS.tiktok,
    linkClassname: styles.linkTiktok,
  },
];

export const bgIcon = [
  {
    id: 1,
    picture: VkIcon,
    className: styles.bgIcon1,
  },
  {
    id: 2,
    picture: TiktokIcon,
    className: styles.bgIcon2,
  },
];
