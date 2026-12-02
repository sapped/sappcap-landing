/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [{
      source: "/book",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }];
  },
};

export default nextConfig;
