import { getTranslations, setRequestLocale } from 'next-intl/server';
import { HomeContent, BgSmokes } from '@/widgets/Home';
import { mockHitsProducts, mockNewsProducts } from '@/widgets/Home/Products/lib/mockProducts';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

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
