export const OLD_SITE_URL = process.env.NEXT_PUBLIC_MAIN_SITE_URL || 'https://alfabulls.com';

export const EXTERNAL_LINKS = {
  catalog: `${OLD_SITE_URL}/catalog`,
  puppies: `${OLD_SITE_URL}/dogs`,
  parents: `${OLD_SITE_URL}/parents`,
  reviews: `${OLD_SITE_URL}/reviews`,
  articles: `${OLD_SITE_URL}/articles`,
  contactsAndStores: `${OLD_SITE_URL}/contacts`,
  aboutNursery: `${OLD_SITE_URL}/nursery`,
  profile: `${OLD_SITE_URL}/profile`,
  user: `${OLD_SITE_URL}/user`,
} as const;

export const INTERNAL_LINKS = {
  home: '/',
  courses: '/courses',
  articles: '/articles',
  contacts: '/contacts',
  aboutStore: '/about/store',
  aboutNursery: '/about/nursery',
  catalog: '/catalog',
  catalogCategory: (category: string) => `${OLD_SITE_URL}/catalog/category/${category}`,
  reviews: '/reviews',
  dogs: '/dogs',
} as const;

export const SOCIAL_LINKS = {
  whatsapp: 'https://api.whatsapp.com/send/?phone=79807427894',
  viber: 'viber://chat?number=%2B79807427894',
  telegram: 'https://t.me/AlfaBulls',
  instagram: 'https://www.instagram.com/alfabulls_official',
  vk: 'https://vk.com/alfabullskennel',
  youtube: 'https://www.youtube.com/@AlfaBulls',
  tiktok: 'https://www.tiktok.com/@alfabullskennel',
  dzen: '',
} as const;
