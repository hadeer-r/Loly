import { notFound } from 'next/navigation';
import serverApi from '../../../../../../../axios/apiServer';
import { getPublicOffersApi } from '../../../../../../../features/offers/api/getOffers';
import PackageDetailsView from '../../../../../../../features/offers/components/PackageDetailsView';
import type { Locale } from '@/lib/seo';

type Props = {
  params: Promise<{ id: string; locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { id, locale } = await params;
  const isAr = (locale as Locale) === 'ar';

  try {
    const response = await getPublicOffersApi(
      { type: 'PackagePrice', page: 1, pageSize: 50 },
      { client: serverApi }
    );
    const offer = (response.items ?? []).find((item) => item.id === id);
    if (offer) {
      return {
        title: offer.name,
        description:
          offer.description ||
          (isAr
            ? 'اختاري الألوان والمقاسات لكل منتج داخل الباقة.'
            : 'Choose colors and sizes for each product in this package.'),
      };
    }
  } catch {
    // Fallback metadata below
  }

  return {
    title: isAr ? 'تفاصيل الباقة' : 'Package Details',
  };
}

export default async function PackageDetailsPage({ params }: Props) {
  const { id } = await params;

  const response = await getPublicOffersApi(
    { type: 'PackagePrice', page: 1, pageSize: 50 },
    { client: serverApi }
  );
  const offer = (response.items ?? []).find(
    (item) => item.id === id && item.type === 'PackagePrice'
  );

  if (!offer) {
    notFound();
  }

  return <PackageDetailsView offer={offer} />;
}
