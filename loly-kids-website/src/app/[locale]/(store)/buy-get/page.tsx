import serverApi from '../../../../../axios/apiServer';
import { getBuyGetOffersApi } from '../../../../../features/buyGet/api/getBuyGetOffers';
import BuyGetOffersView from '../../../../../features/buyGet/components/BuyGetOffersView';
import {
  DEFAULT_BUY_GET_PAGE_SIZE,
  type BuyGetOffersResponse,
} from '../../../../../features/buyGet/buyGet.types';
import { createPageMetadata, type Locale } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return createPageMetadata(locale as Locale, 'buyGet', '/buy-get');
}

export default async function BuyGetPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const resolvedSearchParams = await searchParams;
  const rawPage = Number(resolvedSearchParams.page);
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  let offers: BuyGetOffersResponse = {
    items: [],
    page,
    pageSize: DEFAULT_BUY_GET_PAGE_SIZE,
    totalCount: 0,
  };
  let hasError = false;

  try {
    offers = await getBuyGetOffersApi(
      { page, pageSize: DEFAULT_BUY_GET_PAGE_SIZE },
      { client: serverApi },
    );
  } catch {
    hasError = true;
  }

  return <BuyGetOffersView offers={offers} hasError={hasError} />;
}
