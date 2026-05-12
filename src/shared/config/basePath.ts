export const BASE_PATH = '/AlfaBulls_HomePageDemo_NextJs';

export function withBasePath(absolutePublicPath: string): string {
  if (!absolutePublicPath.startsWith('/')) {
    return `${BASE_PATH}/${absolutePublicPath}`;
  }
  return `${BASE_PATH}${absolutePublicPath}`;
}
