import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { routing } from '@/i18n/routing';
import { montserrat, buyan } from '@/shared/config/ui/fonts';
import { DemoLocaleBar } from '@/components/DemoLocaleBar';
import '../globals.css';

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const title = locale === 'ru' ? 'Alfabulls — демо главной' : 'Alfabulls — home demo';
  return { title };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${montserrat.variable} ${buyan.variable}`}
    >
      <body className={montserrat.className}>
        <NextIntlClientProvider messages={messages}>
          <DemoLocaleBar />
          <main>{children}</main>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
