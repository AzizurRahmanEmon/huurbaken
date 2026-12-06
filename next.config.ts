import type { NextConfig } from "next";

import { PROPERTY_SLUGS } from "./src/data/property-slugs";
import { locales } from "./src/lib/locales";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: locales.flatMap((locale) =>
        PROPERTY_SLUGS.map((slug) => ({
          source: `/${locale}/${slug}`,
          destination: `/${locale}/property/${slug}`,
        })),
      ),
    };
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
