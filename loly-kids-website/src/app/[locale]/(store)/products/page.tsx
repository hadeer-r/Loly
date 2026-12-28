import serverApi from "../../../../../axios/apiServer";
import { getAgeRangesApi } from "../../../../../features/ageRangesCustomer/api/getAgeRanges";
import { getCachedCategories } from "../../../../../features/categories/api/getCachedCategories";
import { getProductsApi } from "../../../../../features/products/api/getProducts";
import ProductsView from "../../../../../features/products/components/ProductsView";
import { parseFilters } from "../../../../../features/products/utils/filters";
import { routing } from "../../../../../i18n/routing";
import { createPageMetadata, type Locale } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return createPageMetadata(locale as Locale, 'products', '/products');
}

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const [{ locale: rawLocale }, resolvedSearchParams] = await Promise.all([
    params,
    searchParams,
  ]);
  const locale = routing.locales.includes(
    rawLocale as (typeof routing.locales)[number]
  )
    ? rawLocale
    : routing.defaultLocale;
  const filters = parseFilters((key) => resolvedSearchParams[key]);
  const client = serverApi;

  const [products, categories, ageRanges, expensive] = await Promise.all([
  getProductsApi(filters, { client }),
  getCachedCategories(locale),
  getAgeRangesApi({ client }),
  // no filters, only the most expensive product
  getProductsApi(
    { ...parseFilters(() => undefined), sort: 'price_desc', pageSize: 1 },
    { client }
  ),
]);
 console.log("products",products)
const highestPrice = expensive.items[0]?.maxEffectivePrice ?? 0;

return (
  <ProductsView
    products={products}
    categories={categories}
    ageRanges={ageRanges}
    filters={filters}
    highestPrice={highestPrice}
  />
);
}
