// The map job listings are a separate Vercel project (orucdev-harita26) served
// under this path. Proxied through its vercel.app address so that nothing
// depends on orucdev.com, which X blocks.
const HARITA_PATH = "/apps/harita-2026-alimlari";
const HARITA_ORIGIN =
  process.env.HARITA_ORIGIN || "https://orucdev-harita26.vercel.app";

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/apps/harita-alimlari",
        destination: HARITA_PATH,
        // Temporary: the target is year-specific, so browsers must not cache it.
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return [
      // Junkyard Sim is a prebuilt static game in public/apps/junkyard-sim.
      {
        source: "/apps/junkyard-sim",
        destination: "/apps/junkyard-sim/index.html",
      },
      // Vercel serves analytics outside the project's basePath.
      {
        source: `${HARITA_PATH}/_vercel/:path*`,
        destination: `${HARITA_ORIGIN}/_vercel/:path*`,
      },
      // Listed separately: on Vercel an empty :path* leaves a trailing slash on
      // the destination, which the target redirects away, causing a loop.
      {
        source: HARITA_PATH,
        destination: `${HARITA_ORIGIN}${HARITA_PATH}`,
      },
      {
        source: `${HARITA_PATH}/:path+`,
        destination: `${HARITA_ORIGIN}${HARITA_PATH}/:path+`,
      },
    ];
  },
};

module.exports = nextConfig;
