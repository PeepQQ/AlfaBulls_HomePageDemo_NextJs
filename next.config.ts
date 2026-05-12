import type { NextConfig } from 'next';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const demoRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/AlfaBulls_HomePageLayout_Next',
  assetPrefix: '/AlfaBulls_HomePageLayout_Next',
  turbopack: {
    root: demoRoot,
  },
  sassOptions: {
    silenceDeprecations: ['legacy-js-api'],
  },
};

export default withNextIntl(nextConfig);
