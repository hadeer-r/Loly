'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useAdminOfferDetails } from '../hooks/useAdminOfferDetails';

export function OfferDetailsRow({ offerId }: { offerId: string }) {
  const locale = useLocale();
  const t = useTranslations('AdminOffers');
  const query = useAdminOfferDetails(offerId);
  const offer = query.data;

  if (query.isLoading) {
    return <p className="text-sm text-gray-400">{t('loadingOffer')}</p>;
  }

  if (query.isError || !offer) {
    return (
      <div className="text-sm text-red-500">
        <p>{t('detailsError')}</p>
        <button
          type="button"
          onClick={() => void query.refetch()}
          className="mt-1 font-bold hover:underline"
        >
          {t('tryAgain')}
        </button>
      </div>
    );
  }

  return (
    <dl className="grid grid-cols-1 gap-4 text-start sm:grid-cols-3">
      <div>
        <dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
          {t('discountPercent')}
        </dt>
        <dd className="mt-1 font-semibold text-gray-700" dir="ltr">
          {offer.discountPercent}%
        </dd>
      </div>
      <div>
        <dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
          {t('endDate')}
        </dt>
        <dd className="mt-1 font-semibold text-gray-700" dir="ltr">
          {new Date(offer.endDate).toLocaleDateString(locale)}
        </dd>
      </div>
      <div>
        <dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
          {t('products')}
        </dt>
        <dd className="mt-1 font-semibold text-gray-700">
          {t('selectedProducts', { count: offer.productIds.length })}
        </dd>
      </div>
    </dl>
  );
}
