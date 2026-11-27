'use client';

// next/image loader for the static GitHub Pages build: there is no image optimization server,
// so serve the original file, with the base path added in front.
import { asset } from './basePath';

export default function imageLoader({ src }: { src: string; width: number; quality?: number }) {
  return asset(src);
}
