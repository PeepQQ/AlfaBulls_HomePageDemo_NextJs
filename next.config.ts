import type { NextConfig } from 'next';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import createNextIntlPlugin from 'next-intl/plugin';
import { BASE_PATH } from './src/shared/config/basePath';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const demoRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  output: 'export',
  basePath: BASE_PATH,
  assetPrefix: BASE_PATH,
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: demoRoot,
  },
  sassOptions: {
    silenceDeprecations: ['legacy-js-api'],
  },
};

export default withNextIntl(nextConfig);
