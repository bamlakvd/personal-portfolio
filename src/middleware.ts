import { defineMiddleware } from 'astro:middleware';
import { getDraftModeProps } from './sanity/draft-mode';

// Netlify's static headers do not cover server-rendered routes.
export const onRequest = defineMiddleware(async (context, next) => {
  if (context.isPrerendered) return next();
  const preview = /^\/preview(?:\/|$)/.test(context.url.pathname);
  const response = preview && !getDraftModeProps(context.cookies).perspectiveCookie
    ? new Response('Open this preview from Sanity Studio.', { status: 403 })
    : await next();
  const headers = new Headers(response.headers);
  headers.set('Cache-Control', 'private, no-store');
  headers.set('Netlify-CDN-Cache-Control', 'no-store');
  headers.set('X-Robots-Tag', 'noindex, nofollow');
  headers.set('Referrer-Policy', 'no-referrer');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  headers.set('X-Frame-Options', 'SAMEORIGIN');
  headers.set('Content-Security-Policy', "base-uri 'none'; object-src 'none'; frame-ancestors 'self'; form-action 'self'");
  return new Response(response.body, {status: response.status, statusText: response.statusText, headers});
});
