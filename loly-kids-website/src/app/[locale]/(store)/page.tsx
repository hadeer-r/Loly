import { Suspense } from "react";
import { HomePage } from "../../../../components/HomePage";
import {
  GamesLoader,
  GamesSkeleton,
  NewArrivalsLoader,
  NewArrivalsSkeleton,
} from "../../../../components/home/HomeProductLoaders";
import { routing } from "../../../../i18n/routing";
import { createPageMetadata, type Locale } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return createPageMetadata(locale as Locale, 'home', '/');
}


export default async function Home({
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
  const page = Math.max(1, Number(resolvedSearchParams.page) || 1);

  return (
    <HomePage
      newArrivalsSection={
        <Suspense fallback={<NewArrivalsSkeleton />}>
          <NewArrivalsLoader page={page} />
        </Suspense>
      }
      gamesSection={
        <Suspense fallback={<GamesSkeleton />}>
          <GamesLoader locale={locale} />
        </Suspense>
      }
    />
  );
}
