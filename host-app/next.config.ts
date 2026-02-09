import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Transpile MFE packages - Next.js handles module resolution natively
  transpilePackages: ['@mfe/rjs', '@mfe/njs'],
};

export default nextConfig;
