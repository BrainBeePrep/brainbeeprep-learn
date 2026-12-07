import type { NextConfig } from "next";
const pagesBuild = process.env.GITHUB_PAGES === "true";
const nextConfig: NextConfig = {
  devIndicators: false,
  ...(pagesBuild ? { output: "export", basePath: "/brainbeeprep-learn", trailingSlash: true, images: { unoptimized: true } } : {}),
  env: { NEXT_PUBLIC_BASE_PATH: pagesBuild ? "/brainbeeprep-learn" : "" },
};
export default nextConfig;
