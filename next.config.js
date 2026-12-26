/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // These used to be separate pages; they are now sections of the home page.
  async redirects() {
    return ['about', 'contact'].map((id) => ({
      source: `/${id}`,
      destination: `/#${id}`,
      permanent: false,
    }));
  },
};

module.exports = nextConfig;
