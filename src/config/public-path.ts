const basePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? '';

export const staticDemo = process.env.NEXT_PUBLIC_STATIC_DEMO === 'true';

export function publicPath(path: `/${string}`) {
  return basePath + path;
}
