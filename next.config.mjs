import mdx from "@next/mdx";

const withMDX = mdx({
  extension: /\.mdx?$/,
  options: {},
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: { optimizePackageImports: ["@once-ui-system/core"] },
  webpack(config) {
    // Once UI's index modules only re-export symbols. Let webpack skip unused
    // re-exports while preserving component styles and other side effects.
    config.module.rules.push({
      test: /[\\/]@once-ui-system[\\/]core[\\/]dist[\\/](?:components[\\/]|modules[\\/]|contexts[\\/])?index\.js$/,
      sideEffects: false,
    });
    return config;
  },
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  transpilePackages: ["next-mdx-remote"],
  async headers() {
    return [{
      source: "/broadcast/:asset*",
      headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
    }];
  },
  images: {
    deviceSizes: [384, 480, 640, 750, 828, 1080, 1200, 1600, 1920, 2048, 3840],
    // We ship our own trusted SVG cover art for projects; allow it to be
    // optimised, sandboxed and served safely.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.google.com",
        pathname: "**",
      },
    ],
  },
  sassOptions: {
    compiler: "modern",
    silenceDeprecations: ["legacy-js-api"],
  },
};

export default withMDX(nextConfig);
