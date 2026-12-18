import path from "node:path";
import type { NextConfig } from "next";

const adminNextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  turbopack: {
    root: path.resolve(__dirname, ".."),
  },
  allowedDevOrigins: [
    "192.168.0.110",
    "192.168.*.*",
    "10.*.*.*",
    "172.16.*.*",
    "*.local",
    "admin.localhost",
  ],
  images: {
    unoptimized: true,
  },
};

export default adminNextConfig;
