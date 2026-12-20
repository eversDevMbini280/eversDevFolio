/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export statique pour la version de prévisualisation (EXPORT=1) ; sans effet sur le déploiement normal.
  ...(process.env.EXPORT === "1" ? { output: "export", trailingSlash: true } : {}),
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
