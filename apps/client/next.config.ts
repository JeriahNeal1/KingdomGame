import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    useTypeScriptCli: true,
  },
  reactCompiler: true,
  turbopack: {
    root: process.cwd(),
  },
  // Type-check with the root `typecheck` script. Next's dependency probe does
  // not yet recognize the TypeScript 7/6 side-by-side alias arrangement.
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
