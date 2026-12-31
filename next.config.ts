import type { NextConfig } from "next";

// Immagini e clip restano in cache un giorno: chi torna non le riscarica.
const media = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];

const nextConfig: NextConfig = {
  async headers() {
    return [
      { source: "/clips/:file*", headers: media },
      { source: "/screenshots/:file*", headers: media },
    ];
  },
};

export default nextConfig;
