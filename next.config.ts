import type { NextConfig } from "next";

import path from "node:path";
const LOADER = path.resolve(__dirname, 'src/visual-edits/component-tagger-loader.js');

// Detect GitHub Pages environment and repo name for correct subpath
const isGithubActions = process.env.GITHUB_ACTIONS === 'true';
const repo = process.env.GITHUB_REPOSITORY?.split('/')?.[1] ?? '';

const nextConfig: NextConfig = {
  // Export as a static site for GitHub Pages
  output: 'export',
  // Add trailing slashes so GitHub Pages can serve directories as pages
  trailingSlash: true,
  // Prefix paths when building on GitHub Actions so assets resolve under /<repo>
  ...(isGithubActions
    ? {
        basePath: `/${repo}`,
        assetPrefix: `/${repo}/`,
      }
    : {}),
  images: {
    // Disable next/image optimization during static export
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
  // Ensure proper build settings
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
  turbopack: {
    rules: {
      "*.{jsx,tsx}": {
        loaders: [LOADER]
      }
    }
  }
};

export default nextConfig;
