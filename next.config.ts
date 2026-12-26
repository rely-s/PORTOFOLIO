import type { NextConfig } from "next";

const pages = process.env.GITHUB_PAGES === "true";
const basePath = pages ? "/PORTOFOLIO" : "";

const config: NextConfig = {
  devIndicators: false,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(pages && {
    output: "export",
    distDir: "pages-dist",
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};
export default config;
