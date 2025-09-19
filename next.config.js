/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  basePath: process.env.NODE_ENV === 'production' ? '/image-comparison-tool' : '',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/image-comparison-tool/' : '',
}

module.exports = nextConfig
