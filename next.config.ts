import type { NextConfig } from "next";

// Content-Security-Policy.
//
// The app loads Google Fonts via an `@import` in `globals.css`
// (fonts.googleapis.com for the stylesheet, fonts.gstatic.com for the font
// files), so those hosts are allow-listed in style-src/font-src.
//
// Next.js injects its own inline bootstrap scripts/styles and, in development,
// relies on `eval` for React Refresh / HMR. We keep 'unsafe-inline' and
// 'unsafe-eval' on script-src to avoid breaking the app rather than ship a
// nonce/hash pipeline that is easy to get wrong. This is a deliberate
// permissive-but-protective tradeoff; the other directives still lock down
// framing, object embedding, and base URIs.
//
// External AI providers (api.kilo.ai, text.pollinations.ai) are called only
// from server-side route handlers, so they are not subject to the browser
// connect-src directive and do not need to be listed here.
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "connect-src 'self'",
].join("; ");

const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: contentSecurityPolicy,
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
