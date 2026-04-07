import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    // Manually exposing non-prefixed variables to the client (legacy)
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
};

export default nextConfig;
