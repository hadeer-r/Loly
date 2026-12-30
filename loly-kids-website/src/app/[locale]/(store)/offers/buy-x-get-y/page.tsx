import { getTranslations } from 'next-intl/server';
import { FaArrowLeft } from 'react-icons/fa';
import serverApi from '../../../../../../axios/apiServer';
import { Link } from '../../../../../../i18n/navigation';
import { getPublicOffersApi } from '../../../../../../features/offers/api/getOffers';
import BuyGetOfferCard from '../../../../../../features/offers/components/BuyGetOfferCard';
import { OFFER_TYPE_CODE, type PublicOffer } from '../../../../../../features/offers/offers.types';
import type { Locale } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isAr = (locale as Locale) === 'ar';
  return {
    title: isAr ? 'اشتري واحصلي على' : 'Buy X Get Y',
    description: isAr
      ? 'اشتري منتجات مختارة واحصلي على منتجات إضافية مجانًا.'
      : 'Buy selected products and get additional products for free.',
  };
}

export default async function BuyXGetYOffersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations('OffersPage');
  const isRtl = locale === 'ar';

  let offers: PublicOffer[] = [];
  let hasError = false;

  try {
    const response = await getPublicOffersApi(
      { type: OFFER_TYPE_CODE.BuyGet, page: 1, pageSize: 20 },
      { client: serverApi }
    );
    offers = (response.items ?? []).filter((o) => o.type === 'BuyGet');
  } catch {
    hasError = true;
  }

  return (
    <main
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-[70vh] bg-gradient-to-b from-loly-blue/10 via-white to-white py-10 md:py-16 px-4 md:px-6 text-start"
    >
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="space-y-4">
          <Link
            href="/offers"
            className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-loly-sky transition-colors"
          >
            <FaArrowLeft size={11} className={isRtl ? 'rotate-180' : ''} />
            {t('backToOffers')}
          </Link>

          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 font-serif">
              {t('buyGetTitle')}
            </h1>
            <p className="text-sm md:text-base text-gray-500 max-w-2xl">
              {t('buyGetDescription')}
            </p>
          </div>
        </div>

        {hasError ? (
          <div
            role="alert"
            className="rounded-3xl border border-red-100 bg-red-50/70 p-8 text-center text-sm text-red-600"
          >
            {t('offersLoadError')}
          </div>
        ) : offers.length === 0 ? (
          <div className="rounded-3xl border border-gray-100 bg-gray-50 p-12 text-center space-y-4">
            <p className="text-base font-semibold text-gray-600">
              {t('emptyBuyGet')}
            </p>
            <Link
              href="/products"
              className="inline-block rounded-full bg-loly-sky px-6 py-2.5 text-xs font-bold text-white hover:bg-gray-900 transition-colors"
            >
              {t('browseProducts')}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {offers.map((offer) => (
              <BuyGetOfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
