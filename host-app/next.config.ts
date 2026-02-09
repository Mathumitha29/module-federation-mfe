import type { NextConfig } from 'next';
const { NextFederationPlugin } = require('@module-federation/nextjs-mf');

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/mfe-rjs/:path*',
        destination: 'http://localhost:3001/:path*',
      },
      {
        source: '/mfe-njs/:path*',
        destination: 'http://localhost:3002/:path*',
      },
    ];
  },
  webpack(config, options) {
    const { isServer } = options;

    config.plugins.push(
      new NextFederationPlugin({
        name: 'host',
        filename: 'static/chunks/remoteEntry.js',
        remotes: {
          mfeRjs: `mfeRjs@http://localhost:3001/remoteEntry.js`,
          mfeNjs: `mfeNjs@http://localhost:3002/_next/static/${isServer ? 'ssr' : 'chunks'}/remoteEntry.js`,
        },
        shared: {},
      })
    );

    return config;
  },
};

export default nextConfig;
