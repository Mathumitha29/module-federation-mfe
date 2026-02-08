import type { NextConfig } from 'next';
const { NextFederationPlugin } = require('@module-federation/nextjs-mf');

const nextConfig: NextConfig = {
  webpack(config, options) {
    const { isServer } = options;

    config.plugins.push(
      new NextFederationPlugin({
        name: 'mfeNjs',
        filename: 'static/chunks/remoteEntry.js',
        exposes: {
          './Button': './components/Button',
          './Dashboard': './components/Dashboard',
          './UserInfo': './components/UserInfo',
        },
        shared: {},
      })
    );

    return config;
  },
};

export default nextConfig;
