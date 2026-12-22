import { getSecret } from 'astro:env/server';
import type { APIRoute } from 'astro';
import { validatePreviewUrl } from '@sanity/preview-url-secret';
import { perspectiveCookieName } from '@sanity/preview-url-secret/constants';
import { sanityClient } from 'sanity:client';
import { createPreviewAuthorizationValue, previewAuthorizationCookieName, previewLifetime } from '../../../sanity/preview-auth';

export const prerender = false;

export const GET: APIRoute = async ({ request, cookies }) => {
  const noStore = { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' };
  const token = getSecret('SANITY_API_READ_TOKEN');
  if (!token) return new Response('Preview is not configured.', { status: 503, headers: noStore });

  const { isValid, redirectTo = '/preview/', studioPreviewPerspective } = await validatePreviewUrl(
    sanityClient.withConfig({ token }),
    request.url,
  );
  if (!isValid) return new Response('Invalid preview link.', { status: 401, headers: noStore });

  // Keep signed preview navigation on the local preview routes only.
  const destination = new URL(redirectTo, request.url);
  const allowed = destination.origin === new URL(request.url).origin &&
    /^\/preview(?:\/projects(?:\/[\w-]+)?)?\/?$/.test(destination.pathname);
  const location = allowed ? destination.pathname + destination.search + destination.hash : '/preview/';

  const partitioned = request.headers.get('sec-fetch-dest') === 'iframe' &&
    request.headers.get('sec-fetch-site') === 'cross-site';
  cookies.set(perspectiveCookieName, studioPreviewPerspective ?? 'drafts', {
    httpOnly: false,
    sameSite: 'none',
    secure: true,
    maxAge: previewLifetime,
    path: '/',
    partitioned,
  });
  cookies.set(previewAuthorizationCookieName, createPreviewAuthorizationValue(token), {
    httpOnly: true,
    sameSite: 'none',
    secure: true,
    maxAge: previewLifetime,
    path: '/',
    partitioned,
  });
  return new Response(null, { status: 307, headers: { ...noStore, Location: location } });
};
