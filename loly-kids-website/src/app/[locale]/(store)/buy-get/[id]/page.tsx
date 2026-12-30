import { cache } from 'react';
import { notFound } from 'next/navigation';
import serverApi from '../../../../../../axios/apiServer';
import { getBuyGetOfferByIdApi } from '../../../../../../features/buyGet/api/getBuyGetOffers';
import BuyGetOfferDetailsView from '../../../../../../features/buyGet/components/BuyGetOfferDetailsView';
import { APIURL } from '../../../../../../constant/api';
import { toError } from '../../../../../../lib/errors';
import { createPageMetadata, type Locale } from '@/lib/seo';

const getBuyGetOffer = cache(async (id: string) => {
  try {
    const offer = await getBuyGetOfferByIdApi(id, { client: serverApi });
    if (!offer) notFound();
    return offer;
  } catch (error) {
    if (toError(error).status === 404) notFound();
    throw error;
  }
});

type Props = { params: Promise<{ id: string; locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { id, locale: routeLocale } = await params;
  const locale = routeLocale as Locale;
  const offer = await getBuyGetOffer(id);
  const firstImage = offer.packageItems.find((product) => product.imageUrl)?.imageUrl;

  return createPageMetadata(locale, 'buyGetDetails', `/buy-get/${encodeURIComponent(id)}`, {
    title: offer.name,
    description: offer.description?.trim() || undefined,
    image: firstImage
      ? {
          url: new URL(firstImage, APIURL).toString(),
          alt: offer.name,
        }
      : undefined,
  });
}

export default async function BuyGetDetailsPage({ params }: Props) {
  const { id, locale: routeLocale } = await params;
  const locale = routeLocale as Locale;
  const offer = await getBuyGetOffer(id);

  return <BuyGetOfferDetailsView offer={offer} locale={locale} />;
}
