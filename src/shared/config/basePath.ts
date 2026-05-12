/**
 * Должен совпадать с basePath / assetPrefix в next.config.ts
 * (деплой GitHub Pages: peepqq.github.io/ИМЯ_РЕПО/...).
 */
export const BASE_PATH = '/AlfaBulls_HomePageLayout_Next';

/** Путь из public/, начинающийся с `/`, с учётом basePath. */
export function withBasePath(absolutePublicPath: string): string {
  if (!absolutePublicPath.startsWith('/')) {
    return `${BASE_PATH}/${absolutePublicPath}`;
  }
  return `${BASE_PATH}${absolutePublicPath}`;
}
