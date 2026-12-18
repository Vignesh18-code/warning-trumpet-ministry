/** Base path the site is served under ("" locally, "/repo-name" on GitHub Pages). */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a site-root path such as "/images/g1.jpg" with the base path. */
export function asset(path: string) {
  return path.startsWith("/") && !path.startsWith("//") ? `${basePath}${path}` : path;
}
