import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;

  const [home, product] = await Promise.all([
    import(`../messages/${locale}/home.json`),
    import(`../messages/${locale}/product.json`),
  ]);

  return {
    locale,
    messages: {
      home: home.default,
      product: product.default,
    },
  };
});
