import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // No Module Federation needed - using local packages instead
  // Packages are pre-compiled to JavaScript, no transpilation needed
};

export default nextConfig;
