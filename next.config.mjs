/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: "/developer-portfolio",
  assetPrefix: "/developer-portfolio/",
  poweredByHeader: false,
};

export default nextConfig;
