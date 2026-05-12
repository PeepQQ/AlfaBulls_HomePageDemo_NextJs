import VideoPreview1 from '@/assets/images/home/channel/videoPreview1.webp';
import VideoPreview2 from '@/assets/images/home/channel/videoPreview2.webp';
import VideoPreview3 from '@/assets/images/home/channel/videoPreview3.webp';
import YoutubeIcon from '@/assets/images/social/youtube.webp';
import styles from '../ui/Channel.module.scss';

export const videoPreviewItems = [
  {
    picture: VideoPreview1,
    href: 'https://youtu.be/zWbLhKUYQ80?si=RPGI2aRwPD0dKvSG',
  },
  {
    picture: VideoPreview2,
    href: 'https://youtu.be/3sTivEevqeY?si=E2VJUJP9PykMpKia',
  },
  {
    picture: VideoPreview3,
    href: 'https://www.youtube.com/watch?v=LN6o6OdMp8Q',
  },
];

export const bgIcons = [
  {
    id: 1,
    picture: YoutubeIcon,
    className: styles.bgIcon1,
  },
  {
    id: 2,
    picture: YoutubeIcon,
    className: styles.bgIcon2,
  },
];
