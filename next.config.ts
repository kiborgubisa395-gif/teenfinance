import type { NextConfig } from "next";

const pagesExport = process.env.PAGES_EXPORT === "true";
const nextConfig: NextConfig = {
  cacheComponents: !pagesExport,
  partialPrefetching: !pagesExport,
  ...(pagesExport ? {
    output: "export" as const,
    basePath: process.env.PAGES_BASE_PATH || "",
    trailingSlash: true,
  } : {}),
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};
export default nextConfig;
