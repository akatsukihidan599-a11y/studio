import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.myanimelist.net',
        port: '',
        pathname: '/**',
      },
    ],
  },
  webpack: (
    config,
    { buildId, dev, isServer, defaultLoaders, nextRuntime, webpack }
  ) => {
    config.externals.push({
      'handlebars': 'commonjs handlebars'
    })
    return config
  },
  experimental: {
    // This is required to allow the Next.js dev server to be accessed from the
    // Firebase Studio development environment.
    allowedDevOrigins: [
      'https://*.cluster-zumahodzirciuujpqvsniawo3o.cloudworkstations.dev',
    ],
  },
};

export default nextConfig;
