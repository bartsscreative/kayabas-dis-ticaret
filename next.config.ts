import type { NextConfig } from 'next';
import { defaultLocale } from './src/i18n/locales';

const staticDemo = process.env.STATIC_DEMO === 'true';
const basePath = process.env.SITE_BASE_PATH ?? '';
if (!/^(?:\/[a-z0-9_-][a-z0-9_.-]*)*$/i.test(basePath)) {
  throw new Error('SITE_BASE_PATH must be empty or a path such as /project-demo.');
}

const config: NextConfig = {
  poweredByHeader: false,
  basePath,
  env: { NEXT_PUBLIC_SITE_BASE_PATH: basePath, NEXT_PUBLIC_STATIC_DEMO: String(staticDemo) },
  images: { formats: ['image/avif', 'image/webp'], unoptimized: staticDemo },
  pageExtensions: staticDemo ? ['tsx', 'ts', 'jsx', 'js'] : ['server.ts', 'tsx', 'ts', 'jsx', 'js'],
  ...(staticDemo ? { output: 'export', distDir: 'out', trailingSlash: true } : {
    async redirects() {
      return [{ source: '/', destination: `/${defaultLocale}`, permanent: false }];
    },
  }),
};

export default config;
