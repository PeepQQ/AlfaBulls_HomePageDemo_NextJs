import { getTranslations } from 'next-intl/server';
import { HomeContent, BgSmokes } from '@/widgets/Home';
import { mockHitsProducts, mockNewsProducts } from '@/widgets/Home/Products/lib/mockProducts';

export default async function HomePage() {
  const t = await getTranslations('home');

  return (
    <>
      <BgSmokes />
      <HomeContent
        t={t}
        newsProducts={mockNewsProducts}
        hitsProducts={mockHitsProducts}
      />
    </>
  );
}
