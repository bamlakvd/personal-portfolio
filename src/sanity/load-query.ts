import type { ClientPerspective, QueryParams } from '@sanity/client';
import { sanityClient } from 'sanity:client';

import { getSecret } from 'astro:env/server';

function parsePerspective(raw?: string): ClientPerspective | undefined {
  if (!raw) return undefined;
  let decoded: string;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    return undefined;
  }
  if (decoded.startsWith('[')) {
    try {
      return JSON.parse(decoded) as ClientPerspective;
    } catch {
      return undefined;
    }
  }
  return decoded as ClientPerspective;
}

export async function loadQuery<T>({
  query,
  params,
  perspectiveCookie,
}: {
  query: string;
  params?: QueryParams;
  perspectiveCookie?: string;
}): Promise<{ data: T; perspective: ClientPerspective }> {
  const token = getSecret('SANITY_API_READ_TOKEN');
  const draftMode = Boolean(perspectiveCookie);
  if (draftMode && !token) {
    throw new Error('SANITY_API_READ_TOKEN is required for draft preview.');
  }

  const perspective: ClientPerspective = draftMode
    ? parsePerspective(perspectiveCookie) ?? 'drafts'
    : 'published';
  const { result } = await sanityClient.fetch<T>(query, params ?? {}, {
    filterResponse: false,
    perspective,
    resultSourceMap: draftMode ? 'withKeyArraySelector' : false,
    stega: draftMode,
    ...(draftMode ? { token } : {}),
    useCdn: !draftMode,
  });

  return { data: result, perspective };
}
