import { createHmac, timingSafeEqual } from 'node:crypto';

export const previewAuthorizationCookieName = 'portfolio-preview-auth';
export const previewLifetime = 3600;

function signature(token: string, expiry: string) {
  return createHmac('sha256', token).update('portfolio-preview-v2:' + expiry).digest('hex');
}

export function createPreviewAuthorizationValue(token: string): string {
  const expiry = String(Math.floor(Date.now() / 1000) + previewLifetime);
  return expiry + '.' + signature(token, expiry);
}

export function isValidPreviewAuthorization(value: string | undefined, token: string | undefined): boolean {
  if (!value || !token || !/^\d{10}\.[0-9a-f]{64}$/.test(value)) return false;
  const [expiry, mac] = value.split('.');
  if (Number(expiry) <= Date.now() / 1000) return false;
  return timingSafeEqual(Buffer.from(mac), Buffer.from(signature(token, expiry)));
}
