import type { AstroCookies } from 'astro';
import { perspectiveCookieName } from '@sanity/preview-url-secret/constants';
import { isValidPreviewAuthorization, previewAuthorizationCookieName } from './preview-auth';

export function getDraftModeProps(cookies: AstroCookies) {
  const token = import.meta.env.SANITY_API_READ_TOKEN;
  const authorized = isValidPreviewAuthorization(cookies.get(previewAuthorizationCookieName)?.value, token);
  return { perspectiveCookie: authorized ? cookies.get(perspectiveCookieName)?.value : undefined };
}
