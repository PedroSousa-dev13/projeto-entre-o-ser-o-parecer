/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  output: 'export',
  basePath: '/projeto-entre-o-ser-o-parecer',
  images: { unoptimized: true },
  distDir: process.env.NEXT_DIST_DIR || '.next',
};
module.exports = nextConfig;
