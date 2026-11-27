import type { NextConfig } from 'next';

// Static build for GitHub Pages: `next build` writes the whole site to out/.
// The deploy workflow sets NEXT_PUBLIC_BASE_PATH to "/<repo>"; locally it is empty.
// Old static-site URLs are redirected by app/[legacy]/route.ts (see lib/legacyPages.ts).
const nextConfig: NextConfig = {
  output: 'export',
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
  // /programs/ → programs/index.html, which GitHub Pages serves for both /programs and /programs/
  trailingSlash: true,
  // No image optimization server on GitHub Pages: serve the original files
  images: { loader: 'custom', loaderFile: './lib/imageLoader.ts' },
};

export default nextConfig;
