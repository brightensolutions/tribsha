/** @type {import('next').NextConfig} */
export default {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/pillars", destination: "/services", permanent: true },
      { source: "/pillars/:slug", destination: "/services/:slug", permanent: true },
      { source: "/products", destination: "/industries", permanent: true },
      { source: "/products/:slug", destination: "/industries/:slug", permanent: true },
    ];
  },
};
