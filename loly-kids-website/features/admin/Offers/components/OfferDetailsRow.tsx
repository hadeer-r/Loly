'use client';

import { useLocale, useTranslations } from 'next-intl';
import { DiscountType, OfferType } from '../offers.types';
import { useAdminOfferDetails } from '../hooks/useAdminOfferDetails';

export function OfferDetailsRow({ offerId }: { offerId: string }) {
  const locale = useLocale();
  const t = useTranslations('AdminOffers');
  const query = useAdminOfferDetails(offerId);
  const offer = query.data;
  if (query.isLoading) return <p className="text-sm text-gray-400">{t('loadingOffer')}</p>;
  if (query.isError || !offer) return <div className="text-sm text-red-500"><p>{t('detailsError')}</p><button type="button" onClick={() => void query.refetch()} className="mt-1 font-bold hover:underline">{t('tryAgain')}</button></div>;

  return (
    <div className="space-y-4">
      {offer.description && <p className="text-sm text-gray-600">{offer.description}</p>}
      <dl className="grid grid-cols-1 gap-4 text-start sm:grid-cols-3">
        <div><dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{t('offerType')}</dt><dd className="mt-1 font-semibold text-gray-700">{t(`types.${offer.type === OfferType.ProductDiscount ? 'productDiscount' : offer.type === OfferType.BuyGet ? 'buyGet' : 'packagePrice'}`)}</dd></div>
        <div><dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{t('startAt')}</dt><dd className="mt-1 font-semibold text-gray-700" dir="ltr">{new Date(offer.startAt).toLocaleString(locale)}</dd></div>
        <div><dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{t('endAt')}</dt><dd className="mt-1 font-semibold text-gray-700" dir="ltr">{new Date(offer.endAt).toLocaleString(locale)}</dd></div>
        {offer.type === OfferType.ProductDiscount && <>
          <div><dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{t('discountType')}</dt><dd className="mt-1 font-semibold text-gray-700">{t(offer.discountType === DiscountType.Percentage ? 'discountTypes.percentage' : 'discountTypes.fixedAmount')}</dd></div>
          <div><dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{t('discountValue')}</dt><dd className="mt-1 font-semibold text-gray-700" dir="ltr">{offer.discountValue} {offer.discountType === DiscountType.Percentage ? '%' : t('currency')}</dd></div>
          <div><dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{t('products')}</dt><dd className="mt-1 font-semibold text-gray-700">{t('selectedProducts', { count: offer.productIds?.length ?? 0 })}</dd></div>
        </>}
        {offer.type === OfferType.BuyGet && <>
          <div><dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{t('payQuantity')}</dt><dd className="mt-1 font-semibold text-gray-700">{offer.payQuantity}</dd></div>
          <div><dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{t('freeQuantity')}</dt><dd className="mt-1 font-semibold text-gray-700">{offer.freeQuantity}</dd></div>
          <div><dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{t('products')}</dt><dd className="mt-1 font-semibold text-gray-700">{t('selectedProducts', { count: offer.productIds?.length ?? 0 })}</dd></div>
        </>}
        {offer.type === OfferType.PackagePrice && <>
          <div><dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{t('packagePrice')}</dt><dd className="mt-1 font-semibold text-gray-700" dir="ltr">{offer.packagePrice} {t('currency')}</dd></div>
          <div><dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{t('packageItems')}</dt><dd className="mt-1 font-semibold text-gray-700">{t('selectedPackageItems', { count: offer.packageItems?.length ?? 0 })}</dd></div>
        </>}
      </dl>
    </div>
  );
}
