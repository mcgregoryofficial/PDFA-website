'use client';

import NextLink from 'next/link';
import type { AnchorHTMLAttributes } from 'react';
import { hrefFor, PREVIEW } from '@/lib/paths';

/**
 * An internal link. In the normal build this is Next's own Link, with client-side navigation.
 * In the static preview it is a plain anchor with a root-relative href, because the client
 * router's pushState would rewrite the URL above the preview's path prefix. See lib/paths.ts.
 */
type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export default function SiteLink({ href, children, ...rest }: Props) {
  if (PREVIEW) {
    return (
      <a href={hrefFor(href)} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <NextLink href={href} {...rest}>
      {children}
    </NextLink>
  );
}
