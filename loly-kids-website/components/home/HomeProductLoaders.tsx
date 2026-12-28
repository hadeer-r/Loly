import serverApi from '../../axios/apiServer';
import { getCachedCategories } from '../../features/categories/api/getCachedCategories';
import type { Category } from '../../features/categories/categories.types';
import { getProductsApi } from '../../features/products/api/getProducts';
import type { ProductsResponse } from '../../features/products/products.types';
import { parseFilters } from '../../features/products/utils/filters';
import { GamesSection, NewArrivalsSection } from './HomeProductSections';

function flattenCategories(items: Category[]): Category[] {
  return items.flatMap((item) => [item, ...flattenCategories(item.children ?? [])]);
}

export function NewArrivalsSkeleton() {
  return (
    <section
      aria-busy="true"
      className="py-16 md:py-20 px-4 md:px-6 max-w-7xl mx-auto text-start"
    >
      <div className="mb-8 flex flex-row items-end justify-between gap-4 md:mb-12">
        <div className="space-y-2">
          <div className="h-3 w-28 rounded-full bg-loly-sky/20 animate-pulse" />
          <div className="h-8 w-44 rounded-lg bg-loly-pink/20 animate-pulse md:h-10 md:w-56" />
        </div>
        <div className="flex shrink-0 gap-2">
          <div className="h-10 w-10 rounded-full bg-gray-100 animate-pulse" />
          <div className="h-10 w-10 rounded-full bg-gray-100 animate-pulse" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-6">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="overflow-hidden rounded-3xl border border-gray-100 bg-white p-4 shadow-sm"
          >
            <div className="aspect-square w-full rounded-2xl bg-gray-100 animate-pulse" />
            <div className="mt-4 space-y-2">
              <div className="h-4 w-3/4 rounded bg-gray-100 animate-pulse" />
              <div className="h-4 w-1/3 rounded bg-loly-pink/15 animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function GamesSkeleton() {
  return (
    <section
      aria-busy="true"
      className="py-16 md:py-20 px-4 md:px-6 max-w-7xl mx-auto text-start"
    >
      <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end md:mb-12">
        <div className="space-y-2">
          <div className="h-3 w-28 rounded-full bg-loly-sky/20 animate-pulse" />
          <div className="h-8 w-36 rounded-lg bg-loly-pink/20 animate-pulse md:h-10 md:w-44" />
        </div>
        <div className="h-10 w-32 rounded-full bg-gray-100 animate-pulse" />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="overflow-hidden rounded-3xl border border-gray-100 bg-white p-4 shadow-sm"
          >
            <div className="aspect-square w-full rounded-2xl bg-gray-100 animate-pulse" />
            <div className="mt-4 space-y-2">
              <div className="h-4 w-3/4 rounded bg-gray-100 animate-pulse" />
              <div className="h-4 w-1/3 rounded bg-loly-pink/15 animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export async function NewArrivalsLoader({ page }: { page: number }) {
  const baseFilters = parseFilters(() => undefined);
  let products: ProductsResponse | null = null;
  let error = false;

  try {
    products = await getProductsApi(
      { ...baseFilters, sort: 'newest', pageSize: 8, page },
      { client: serverApi }
    );
  } catch {
    error = true;
  }

  return <NewArrivalsSection products={products} error={error} />;
}

export async function GamesLoader({ locale }: { locale: string }) {
  const baseFilters = parseFilters(() => undefined);
  let categories: Category[] = [];

  try {
    categories = await getCachedCategories(locale);
  } catch {
    categories = [];
  }

  const gamesCategory = flattenCategories(categories).find(({ name }) =>
    /^(games?|ألعاب|العاب)$/i.test(name.trim())
  );

  let products: ProductsResponse | null = null;
  let error = false;

  if (gamesCategory) {
    try {
      products = await getProductsApi(
        {
          ...baseFilters,
          categoryId: gamesCategory.id,
          page: 1,
          pageSize: 5,
          sort: 'newest',
        },
        { client: serverApi }
      );
    } catch {
      error = true;
    }
  }

  return <GamesSection products={products} error={error} />;
}
