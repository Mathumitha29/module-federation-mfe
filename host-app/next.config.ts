import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // No Module Federation needed - using local packages instead
  transpilePackages: ['@mfe/rjs', '@mfe/njs'],
};

export default nextConfig;
