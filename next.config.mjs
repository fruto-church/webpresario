/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: '/:path*', has: [{ type: 'host', value: 'www.webpresario.co' }], destination: 'https://webpresario.co/:path*', permanent: true },
    ];
  },
};
export default nextConfig;
