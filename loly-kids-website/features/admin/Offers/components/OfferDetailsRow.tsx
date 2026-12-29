'use client';

import { useLocale, useTranslations } from 'next-intl';
import type { OfferPackageItem } from '../offers.types';
import { useAdminOfferDetails } from '../hooks/useAdminOfferDetails';
import { useOfferProductVariants } from '../hooks/useOfferProductVariants';
import { OFFER_TYPE_TRANSLATION_KEY, isPercentageDiscount } from '../utils/offer-type';
import { formatDate } from '../utils/formatDate';

export function OfferDetailsRow({ offerId }: { offerId: string }) {
  const locale = useLocale();
  const t = useTranslations('AdminOffers');
  const query = useAdminOfferDetails(offerId);
  const offer = query.data;

  if (query.isLoading) return <p className="text-sm text-gray-400">{t('loadingOffer')}</p>;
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

  const typeLabel = OFFER_TYPE_TRANSLATION_KEY[offer.type]
    ? t(OFFER_TYPE_TRANSLATION_KEY[offer.type])
    : offer.type;
  const isPercent = isPercentageDiscount(offer.discountType);

  return (
    <div className="space-y-4">
      {offer.description && <p className="text-sm text-gray-600">{offer.description}</p>}
      <dl className="grid grid-cols-1 gap-4 text-start sm:grid-cols-4">
        <div>
          <dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
            {t('offerType')}
          </dt>
          <dd className="mt-1 font-semibold text-gray-700">{typeLabel}</dd>
        </div>
        <div>
          <dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
            {t('startAt')}
          </dt>
          <dd className="mt-1 font-semibold text-gray-700">
            {formatDate(offer.startAt,locale)}
          </dd>
        </div>
        <div>
          <dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
            {t('endAt')}
          </dt>
          <dd className="mt-1 font-semibold text-gray-700">
            {formatDate(offer.endAt,locale)}
          </dd>
        </div>
        <div>
          <dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
            {t('featured')}
          </dt>
          <dd className="mt-1 font-semibold text-gray-700">
            {offer.isFeatured ? t('yes') : t('no')}
          </dd>
        </div>

        {offer.type === 'ProductDiscount' && (
          <>
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                {t('discountType')}
              </dt>
              <dd className="mt-1 font-semibold text-gray-700">
                {t(isPercent ? 'discountTypes.percentage' : 'discountTypes.fixedAmount')}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                {t('discountValue')}
              </dt>
              <dd className="mt-1 font-semibold text-gray-700" >
                {offer.discountValue ?? 0} {isPercent ? '%' : t('currency')}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                {t('products')}
              </dt>
              <dd className="mt-1 font-semibold text-gray-700">
                {t('selectedProducts', { count: offer.productIds?.length ?? 0 })}
              </dd>
            </div>
          </>
        )}

        {offer.type === 'BuyGet' && (
          <>
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                {t('payQuantity')}
              </dt>
              <dd className="mt-1 font-semibold text-gray-700">{offer.payQuantity ?? 0}</dd>
            </div>
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                {t('freeQuantity')}
              </dt>
              <dd className="mt-1 font-semibold text-gray-700">{offer.freeQuantity ?? 0}</dd>
            </div>
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                {t('products')}
              </dt>
              <dd className="mt-1 font-semibold text-gray-700">
                {t('selectedProducts', { count: offer.productIds?.length ?? 0 })}
              </dd>
            </div>
          </>
        )}

        {offer.type === 'PackagePrice' && (
          <>
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                {t('packagePrice')}
              </dt>
              <dd className="mt-1 font-semibold text-gray-700" dir="ltr">
                {offer.packagePrice ?? 0} {t('currency')}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                {t('packageItems')}
              </dt>
              <dd className="mt-1 font-semibold text-gray-700">
                {t('selectedPackageItems', { count: offer.packageItems?.length ?? 0 })}
              </dd>
            </div>
          </>
        )}
      </dl>

      {(offer.type === 'ProductDiscount' || offer.type === 'BuyGet') &&
        (offer.productIds?.length ?? 0) > 0 && (
          <div className="space-y-2">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
              {t('products')}
            </h3>
            <div className="flex flex-wrap gap-2">
              {offer.productIds?.map((productId) => (
                <OfferProductBadge key={productId} productId={productId} locale={locale} />
              ))}
            </div>
          </div>
        )}

      {offer.type === 'PackagePrice' && (offer.packageItems?.length ?? 0) > 0 && (
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
          <table className="w-full text-start text-sm">
            <thead className="bg-gray-100 text-[10px] font-bold uppercase tracking-widest text-gray-500">
              <tr>
                <th className="px-4 py-2.5">{t('packageProduct')}</th>
                <th className="px-4 py-2.5">{t('variant')}</th>
                <th className="px-4 py-2.5">{t('quantity')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {offer.packageItems?.map((item) => (
                <PackageItemDetailRow
                  key={`${item.productId}::${item.variantId ?? 'null'}`}
                  item={item}
                  locale={locale}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function OfferProductBadge({ productId, locale }: { productId: string; locale: string }) {
  const productQuery = useOfferProductVariants(productId);
  const product = productQuery.data;
  const label = product
    ? locale === 'ar'
      ? product.nameAr || product.name
      : product.nameEn || product.name
    : productId;

  return (
    <span className="inline-flex items-center rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-semibold text-gray-700">
      {label}
    </span>
  );
}

function PackageItemDetailRow({ item, locale }: { item: OfferPackageItem; locale: string }) {
  const t = useTranslations('AdminOffers');
  const productQuery = useOfferProductVariants(item.productId);
  const product = productQuery.data;
  const productName = product
    ? locale === 'ar'
      ? product.nameAr || product.name
      : product.nameEn || product.name
    : item.productId;
  const variant = item.variantId
    ? product?.variants.find((entry) => entry.id === item.variantId)
    : undefined;
  const variantLabel = !item.variantId
    ? t('anyVariant')
    : variant
      ? [variant.size, variant.color].filter(Boolean).join(' / ') || variant.sku
      : item.variantId;

  return (
    <tr>
      <td className="px-4 py-2.5 font-medium text-gray-700">{productName}</td>
      <td className="px-4 py-2.5 text-gray-600">{variantLabel}</td>
      <td className="px-4 py-2.5 font-semibold text-gray-800">{item.quantity}</td>
    </tr>
  );
}
