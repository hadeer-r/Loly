import 'server-only';
import { APIURL } from '../../../constant/api';
import type { Category } from '../categories.types';

// Public categories change rarely, so Next.js may reuse a response for this long.
export const CATEGORIES_REVALIDATE_SECONDS = 300;

/**
 * Server-only, cached variant of getCategoriesApi for the store layout.
 *
 * It deliberately uses plain fetch (not the shared serverApi client) so that no
 * cookies or Authorization header are ever attached. The categories endpoint is
 * public, which means nothing user-specific can end up in the shared cache.
 * The only request header that varies is Accept-Language, so the cache is
 * effectively keyed by locale.
 */
export async function getCachedCategories(locale: string): Promise<Category[]> {
  const res = await fetch(`${APIURL}categories`, {
    headers: {
      Accept: 'application/json',
      'Accept-Language': locale,
    },
    next: { revalidate: CATEGORIES_REVALIDATE_SECONDS, tags: ['categories'] },
  });

  if (!res.ok) {
    throw new Error(`Failed to load categories (${res.status})`);
  }

  return (await res.json()) as Category[];
}
