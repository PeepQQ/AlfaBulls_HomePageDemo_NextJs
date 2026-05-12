'use client';

import { useLocale } from 'next-intl';
import { usePathname, Link } from '@/i18n/navigation';

export function DemoLocaleBar() {
  const pathname = usePathname();
  const locale = useLocale();

  return (
    <header
      className="fixed left-0 right-0 top-0 z-[200] flex h-14 items-center justify-end gap-3 border-b border-[#333] bg-[#181818] px-4 text-sm text-white"
      role="navigation"
      aria-label="Language"
    >
      <Link
        href={pathname}
        locale="ru"
        className={locale === 'ru' ? 'font-semibold text-[var(--color-peach)]' : 'text-[var(--color-text-dim)]'}
      >
        RU
      </Link>
      <span className="text-[var(--color-border)]">|</span>
      <Link
        href={pathname}
        locale="en"
        className={locale === 'en' ? 'font-semibold text-[var(--color-peach)]' : 'text-[var(--color-text-dim)]'}
      >
        EN
      </Link>
    </header>
  );
}
