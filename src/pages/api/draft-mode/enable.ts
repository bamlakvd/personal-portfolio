import type { APIRoute } from 'astro';
import { validatePreviewUrl } from '@sanity/preview-url-secret';
import { perspectiveCookieName } from '@sanity/preview-url-secret/constants';
import { sanityClient } from 'sanity:client';
import { createPreviewAuthorizationValue, previewAuthorizationCookieName } from '../../../sanity/preview-auth';

export const prerender = false;

export const GET: APIRoute = async ({ request, cookies }) => {
  const noStore = { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' };
  const token = import.meta.env.SANITY_API_READ_TOKEN;
  if (!token) return new Response('Preview is not configured.', { status: 503, headers: noStore });

  const { isValid, redirectTo = '/preview/', studioPreviewPerspective } = await validatePreviewUrl(
    sanityClient.withConfig({ token }),
    request.url,
  );
  if (!isValid) return new Response('Invalid preview link.', { status: 401, headers: noStore });

  const partitioned = request.headers.get('sec-fetch-dest') === 'iframe' &&
    request.headers.get('sec-fetch-site') === 'cross-site';
  cookies.set(perspectiveCookieName, studioPreviewPerspective ?? 'drafts', {
    httpOnly: false,
    sameSite: 'none',
    secure: true,
    path: '/',
    partitioned,
  });
  cookies.set(previewAuthorizationCookieName, createPreviewAuthorizationValue(token), {
    httpOnly: true,
    sameSite: 'none',
    secure: true,
    path: '/',
    partitioned,
  });
  return new Response(null, { status: 307, headers: { ...noStore, Location: redirectTo } });
};
