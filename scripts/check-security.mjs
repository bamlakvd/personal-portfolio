// Local checks use the production output and a temporary, in-memory test key.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { createPreviewAuthorizationValue, isValidPreviewAuthorization } from '../src/sanity/preview-auth.ts';

const testKey = randomUUID();
const cookie = createPreviewAuthorizationValue(testKey);
assert.equal(isValidPreviewAuthorization(cookie, testKey), true);
assert.equal(isValidPreviewAuthorization(undefined, testKey), false);
assert.equal(isValidPreviewAuthorization(cookie, undefined), false);
const now = Date.now;
try {
  Date.now = () => now() + 3601 * 1000;
  assert.equal(isValidPreviewAuthorization(cookie, testKey), false);
} finally { Date.now = now; }

let pages = 0;
for (const file of readdirSync('dist', {recursive: true})) {
  const name = file.replaceAll('\\', '/');
  assert(!/(^|\/)\.env(\.|$)/.test(name), 'Unexpected environment file in output');
  if (!/\.(html|js|css|json|map)$/.test(name)) continue;
  const body = readFileSync('dist/' + name, 'utf8');
  if (process.env.SANITY_API_READ_TOKEN) {
    assert(!body.includes(process.env.SANITY_API_READ_TOKEN), 'Read token found in public output');
  }
  if (!name.endsWith('.html') || name.startsWith('admin/')) continue;
  pages++;
  assert(/http-equiv="Content-Security-Policy"/i.test(body), 'Missing CSP on ' + name);
  for (const tag of body.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/type="application\/(ld\+)?json"/.test(tag[1])) continue;
    assert(/\bsrc="\/(?!\/)/.test(tag[1]) && !tag[2].trim(), 'Unexpected script on ' + name);
  }
}
assert(pages > 0, 'Run the production build first');
console.log('Verified preview expiry and checked ' + pages + ' public HTML pages.');
