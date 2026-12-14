const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      ...["type-1-diabetes", "type-2-diabetes"].map(slug => ({source: `/specialities/${slug}`, destination: "/specialities/diabetes", permanent: true})),
      ...["obesity", "metabolic-health"].map(slug => ({source: `/specialities/${slug}`, destination: "/specialities/metabolic-health-obesity", permanent: true})),
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/(images|videos)/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] },
    ];
  },
};
export default nextConfig;
