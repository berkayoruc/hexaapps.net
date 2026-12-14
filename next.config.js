/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/apps/harita-alimlari",
        destination: "https://www.orucdev.com/harita-2026-alimlar",
        // Temporary: the target is year-specific, so browsers must not cache it.
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;
