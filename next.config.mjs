/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingIncludes: {
    "/": ["./projects/**/*.md", "./data/**/*.md", "./posts/**/*.md"],
    "/about": ["./posts/**/*.md"],
    "/portfolio": ["./projects/**/*.md"],
    "/portfolio/:id*": ["./projects/**/*.md", "./posts/**/*.md"],
    "/blog": ["./posts/**/*.md"],
    "/blog/:slug*": ["./posts/**/*.md"],
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.supabase.co',
      },
      {
        protocol: 'https',
        hostname: '**.supabase.in',
      },
      {
        protocol: 'https',
        hostname: 'open-vsx.org',
      },
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
    ],
  },
};

export default nextConfig;
