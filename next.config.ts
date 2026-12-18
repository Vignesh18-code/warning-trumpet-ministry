import type { NextConfig } from "next";

/**
 * GitHub Pages build: `GITHUB_PAGES=true npm run build` writes a static site to `out/`,
 * served under the repository path (e.g. /warning-trumpet-ministry). The deploy workflow
 * passes that path in PAGES_BASE_PATH. Locally and on Vercel nothing changes.
 */
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? (process.env.PAGES_BASE_PATH ?? "/warning-trumpet-ministry") : "";

const nextConfig: NextConfig = {
  ...(isPages ? { output: "export" as const, basePath } : {}),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: isPages
    ? // No image server on a static host: serve the files as they are, with the base path added
      { loader: "custom", loaderFile: "./lib/image-loader.ts" }
    : { formats: ["image/avif", "image/webp"] },
};

export default nextConfig;
