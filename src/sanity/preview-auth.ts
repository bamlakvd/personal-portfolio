import { createHmac, timingSafeEqual } from 'node:crypto';

export const previewAuthorizationCookieName = 'portfolio-preview-auth';

export function createPreviewAuthorizationValue(token: string): string {
  return createHmac('sha256', token).update('portfolio-draft-preview-v1').digest('hex');
}

export function isValidPreviewAuthorization(value: string | undefined, token: string | undefined): boolean {
  if (!value || !token) return false;
  const supplied = Buffer.from(value);
  const expected = Buffer.from(createPreviewAuthorizationValue(token));
  return supplied.length === expected.length && timingSafeEqual(supplied, expected);
}
