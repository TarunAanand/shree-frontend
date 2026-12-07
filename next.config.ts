import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'standalone',
  images: {
    remotePatterns: [
      // {
      //   protocol: "http",
      //   hostname: "127.0.0.1",
      //   port: "5000",
      //   pathname: "/images/**",
      // },
      // {
      //   protocol: 'http',
      //   hostname: 'localhost',
      //   port: '5000',
      //   pathname: '/images/**',
      // },
      {
        protocol: 'https',
        hostname: 'shreemobiles-product-images.s3.ap-south-1.amazonaws.com',
        port: '',
        pathname: '/**',
      },
    ],
    
  },
};

export default nextConfig;
