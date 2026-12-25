import type { NextConfig } from 'next';
import { defaultLocale } from './src/i18n/locales';

const config: NextConfig = {
  poweredByHeader: false,
  images: { formats: ['image/avif', 'image/webp'] },
  async redirects() {
    return [{ source: '/', destination: `/${defaultLocale}`, permanent: false }];
  },
};

export default config;
