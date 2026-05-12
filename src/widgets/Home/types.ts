import type { getTranslations } from 'next-intl/server';

export type Translator = Awaited<ReturnType<typeof getTranslations>>;

export interface TranslationsProps {
  t: Translator;
}
