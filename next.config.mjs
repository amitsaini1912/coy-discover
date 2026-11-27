/** @type {import('next').NextConfig} */
const nextConfig = {
  // assignment asks for /feed, /swipe, /matches so map them to the api routes
  async rewrites() {
    return [
      { source: "/feed", destination: "/api/feed" },
      { source: "/swipe", destination: "/api/swipe" },
      { source: "/matches", destination: "/api/matches" },
    ];
  },
};
export default nextConfig;
