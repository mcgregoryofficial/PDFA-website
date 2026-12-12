/** @type {import('next').NextConfig} */
const staticPreview = process.env.STATIC_PREVIEW === '1';

const nextConfig = {
  reactStrictMode: true,
  // STATIC_PREVIEW=1 produces a fully static ./out bundle for the private preview.
  // Unset (the default) it builds a normal Vercel deployment with the contact API route.
  ...(staticPreview ? { output: 'export', images: { unoptimized: true }, trailingSlash: false } : {}),
  env: { NEXT_PUBLIC_STATIC_PREVIEW: staticPreview ? '1' : '' },
};
export default nextConfig;
