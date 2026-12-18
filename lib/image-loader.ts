"use client";

import { asset } from "./asset";

/** next/image loader for the static GitHub Pages build: original file + base path. */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  // `w` keeps each srcset entry distinct; a static host ignores the query string
  return `${asset(src)}?w=${width}`;
}
