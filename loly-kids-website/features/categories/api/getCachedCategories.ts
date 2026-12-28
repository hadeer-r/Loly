import 'server-only';
import { APIURL } from '../../../constant/api';
import type { Category } from '../categories.types';

export const CATEGORIES_REVALIDATE_SECONDS = 300;
export const CATEGORIES_CACHE_TAG = 'categories';

/**
 * Fetches public storefront categories with Next.js server-side caching (300s).
 *
 * - Keyed per locale via `Accept-Language` and tagged with both `categories`
 *   and `categories:<locale>` so public data stays isolated from user cookies.
 * - Never sends cookies or `Authorization` headers; safe for shared caching.
 * - Stale-data behavior: category updates made in Admin may take up to
 *   300 seconds (5 minutes) to appear on the storefront until on-demand
 *   invalidation (`revalidateTag('categories')`) is wired into admin mutations
 *   via a Server Action or Route Handler.
 */
export async function getCachedCategories(locale: string): Promise<Category[]> {
  const normalizedLocale = locale.split('-')[0] === 'en' ? 'en' : 'ar';

  const response = await fetch(`${APIURL}categories`, {
    headers: {
      Accept: 'application/json',
      'Accept-Language': normalizedLocale,
    },
    next: {
      revalidate: CATEGORIES_REVALIDATE_SECONDS,
      tags: [CATEGORIES_CACHE_TAG, `${CATEGORIES_CACHE_TAG}:${normalizedLocale}`],
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch categories (${response.status})`);
  }

  return response.json() as Promise<Category[]>;
}
