import type { NextConfig } from 'next';

const isExport = process.env.NEXT_OUTPUT === 'export';

const nextConfig: NextConfig = {
  ...(isExport ? { output: 'export' as const, trailingSlash: true, images: { unoptimized: true } } : {}),
  async redirects() {
    if (isExport) return [];
    return [{ source: '/', destination: '/en', permanent: false }];
  },
};

export default nextConfig;
