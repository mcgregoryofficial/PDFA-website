/**
 * Internal URLs, written once so they work in both builds.
 *
 * The normal build (Vercel) is served from the root of a domain, so absolute paths such as
 * `/about` and `/logo.jpg` are correct.
 *
 * The static preview build may be served from *under a path prefix* rather than at a domain
 * root. Absolute paths would then resolve above that prefix and 404 — which is exactly what
 * happened the first time this site was previewed. So in preview mode every internal URL is
 * emitted relative to the site root, and each exported page carries a <base> tag giving its
 * depth (injected by scripts/build-preview.mjs) for those relative URLs to resolve against.
 *
 * This file has no 'use client' marker on purpose: server components call these too.
 */
export const PREVIEW = process.env.NEXT_PUBLIC_STATIC_PREVIEW === '1';

/** `/about` -> `about.html`, `/` -> `index.html`, `/x?y#z` keeps its query and hash. */
export function hrefFor(href: string): string {
  if (!PREVIEW || !href.startsWith('/')) return href;
  const cut = href.search(/[?#]/);
  const path = cut === -1 ? href : href.slice(0, cut);
  const rest = cut === -1 ? '' : href.slice(cut);
  const clean = path.replace(/\/+$/, '');
  return (clean === '' ? 'index' : clean.slice(1)) + '.html' + rest;
}

/** `/logo.jpg` -> `logo.jpg` in preview; unchanged otherwise. */
export function asset(path: string): string {
  return PREVIEW && path.startsWith('/') ? path.slice(1) : path;
}
