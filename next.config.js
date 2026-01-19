/** @type {import('next').NextConfig} */

const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  trailingSlash: true,
  basePath: "/weglot-demo",
  assetPrefix: "/weglot-demo",
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;

