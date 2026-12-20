import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Ships native cwebp binaries; must be resolved at runtime, not bundled.
  serverExternalPackages: ["webp-converter"],
  // Articles moved from /blog to /articles; keep old links and indexed URLs working.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.supplyintelligence.org" }],
        destination: "https://supplyintelligence.org/:path*",
        permanent: true,
      },
      { source: "/blog", destination: "/articles", permanent: true },
      { source: "/blog/:path*", destination: "/articles/:path*", permanent: true },
    ]
  },
}

export default nextConfig
