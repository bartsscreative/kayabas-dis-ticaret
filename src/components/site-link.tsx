import Link from 'next/link';
import type { ComponentProps } from 'react';

type SiteLinkProps = Omit<ComponentProps<'a'>, 'href' | 'target' | 'rel'> & {
  href: `/${string}` | `https://${string}` | `http://${string}`;
};

export function SiteLink({ href, ...props }: SiteLinkProps) {
  if (!href.startsWith('/') || href.startsWith('//')) {
    return <a {...props} href={href} target="_blank" rel="noopener noreferrer" />;
  }

  return <Link {...props} href={href} prefetch={false} />;
}
