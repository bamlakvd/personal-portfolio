import type { APIRoute } from 'astro';
import { perspectiveCookieName } from '@sanity/preview-url-secret/constants';
import { previewAuthorizationCookieName } from '../../../sanity/preview-auth';

export const prerender = false;

export const GET: APIRoute = async () => {
  const headers = new Headers();
  for (const name of [perspectiveCookieName, previewAuthorizationCookieName]) {
    const expired = [`${name}=`, 'Path=/', 'Secure', 'SameSite=None', 'Max-Age=0'];
    headers.append('Set-Cookie', expired.join('; '));
    headers.append('Set-Cookie', [...expired, 'Partitioned'].join('; '));
  }
  headers.set('Location', '/');
  headers.set('Cache-Control', 'no-store');
  headers.set('Referrer-Policy', 'no-referrer');
  return new Response(null, { status: 307, headers });
};
