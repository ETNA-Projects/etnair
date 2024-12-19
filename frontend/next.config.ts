/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'minio.etnair.website',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'minio.etnair.website',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;
