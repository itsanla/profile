import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  "output": "export",
  // dev server di Bima dibuka lewat profile-dev.anla.works untuk dicek sebelum rilis
  allowedDevOrigins: ["profile-dev.anla.works", "profile-api-dev.anla.works"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
