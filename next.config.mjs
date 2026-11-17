/** @type {import('next').NextConfig} */
const nextConfig = {
<<<<<<< HEAD
  // Static export — the site is served from S3 behind CloudFront (see infra/)
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};
=======
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ['image/avif', 'image/webp'] },
}
>>>>>>> f5fc10a (Rebuild portfolio as a Cloud/Data/AI engineering site)

export default nextConfig
