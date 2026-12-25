export default {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/work/fastresponce",
        destination: "/work/fastresponse",
        permanent: true,
      },
    ];
  },
  devIndicators: false,
  serverExternalPackages: ["pg"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Content-Security-Policy",
            value:
              "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'",
          },
        ],
      },
    ];
  },
};
