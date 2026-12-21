import type { NextConfig } from "next"
import { ARTIFACT_FAMILY_CONTENT } from "./lib/artifact-content"

// Template families are consolidated onto one page per family
// (/artifacts/<family>). Every old per-format URL permanently redirects
// (301) to its family page. The list is generated from the family
// content map so it always covers each known family's format editions;
// the artifact page itself also redirects any other format slug.
const ARTIFACT_FORMAT_SUFFIXES = [
  "-blank-pdf",
  "-blank-docx",
  "-blank-xlsx",
  "-pdf",
  "-docx",
  "-xlsx",
]

const artifactFormatRedirects = Object.keys(ARTIFACT_FAMILY_CONTENT).flatMap(
  (familySlug) =>
    ARTIFACT_FORMAT_SUFFIXES.map((suffix) => ({
      source: `/artifacts/${familySlug}${suffix}`,
      destination: `/artifacts/${familySlug}`,
      statusCode: 301,
    })),
)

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
      ...artifactFormatRedirects,
    ]
  },
}

export default nextConfig
