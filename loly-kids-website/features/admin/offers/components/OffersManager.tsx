'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { FaCalendarAlt, FaEdit, FaPlus, FaTag, FaTrash } from 'react-icons/fa';
import {
  DISCOUNT_TYPE_CODE,
  OFFER_TYPE_CODE,
  type OfferTypeCode,
} from '../../../offers/offers.types';
import {
  useAdminOffers,
  useDeleteOffer,
  useUpdateOffer,
} from '../hooks/useAdminOffers';
import type { AdminOffer, OfferMutationBody } from '../offers.types';

const OfferFormDialog = dynamic(() => import('./OfferFormDialog'), {
  ssr: false,
});

function offerToUpdateBody(offer: AdminOffer, overrides: Partial<OfferMutationBody>): OfferMutationBody {
  return {
    type: OFFER_TYPE_CODE[offer.type],
    name: offer.name,
    description: offer.description,
    startAt: offer.startAt,
    endAt: offer.endAt,
    isFeatured: offer.isFeatured,
    isActive: offer.isActive,
    discountType: offer.discountType ? DISCOUNT_TYPE_CODE[offer.discountType] : null,
    discountValue: offer.discountValue,
    payQuantity: offer.payQuantity,
    freeQuantity: offer.freeQuantity,
    packagePrice: offer.packagePrice,
    productIds: offer.productIds ?? [],
    packageItems: (offer.packageItems ?? []).map((item) => ({
      productId: item.productId,
      variantId: item.variantId ?? null,
      quantity: item.quantity,
    })),
    ...overrides,
  };
}

export default function OffersManager() {
  const t = useTranslations('AdminOffers');
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const [typeFilter, setTypeFilter] = useState<OfferTypeCode | undefined>(undefined);
  const [dialogState, setDialogState] = useState<
    { open: false } | { open: true; offer: AdminOffer | null }
  >({ open: false });

  const { data, isLoading, isError, refetch } = useAdminOffers({
    page: 1,
    pageSize: 50,
    type: typeFilter,
  });
  const deleteOffer = useDeleteOffer();
  const updateOffer = useUpdateOffer();

  const offers = data?.items ?? [];

  const handleDelete = (offer: AdminOffer) => {
    if (window.confirm(t('confirmDelete', { name: offer.name }))) {
      deleteOffer.mutate(offer.id);
    }
  };

  const handleToggleActive = (offer: AdminOffer) => {
    updateOffer.mutate({
      id: offer.id,
      body: offerToUpdateBody(offer, { isActive: !offer.isActive }),
    });
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen bg-gray-50 py-10 px-4 md:px-6 text-start"
    >
      <main className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 font-serif">
              {t('title')}
            </h1>
            <p className="text-sm text-gray-500">{t('subtitle')}</p>
          </div>

          <button
            type="button"
            onClick={() => setDialogState({ open: true, offer: null })}
            className="inline-flex items-center gap-2 rounded-2xl bg-loly-rose px-6 py-3.5 text-sm font-bold text-white shadow-md hover:bg-gray-900 transition-colors"
          >
            <FaPlus size={12} />
            {t('createNewOffer')}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { label: t('allTypes'), value: undefined },
            { label: t('typePackage'), value: OFFER_TYPE_CODE.PackagePrice },
            { label: t('typeBuyGet'), value: OFFER_TYPE_CODE.BuyGet },
            { label: t('typeDiscount'), value: OFFER_TYPE_CODE.ProductDiscount },
          ].map((option) => (
            <button
              key={option.label}
              type="button"
              onClick={() => setTypeFilter(option.value)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold border transition-colors ${
                typeFilter === option.value
                  ? 'border-loly-rose bg-loly-rose text-white'
                  : 'border-gray-200 bg-white text-gray-600 hover:border-loly-pink'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-44 rounded-3xl bg-white border border-gray-100 p-6 animate-pulse"
              />
            ))}
          </div>
        ) : isError ? (
          <div
            role="alert"
            className="rounded-3xl border border-red-100 bg-red-50 p-8 text-center space-y-3"
          >
            <p className="text-sm font-semibold text-red-600">{t('loadError')}</p>
            <button
              type="button"
              onClick={() => refetch()}
              className="rounded-full bg-red-600 px-5 py-2 text-xs font-bold text-white"
            >
              {t('retry')}
            </button>
          </div>
        ) : offers.length === 0 ? (
          <div className="rounded-3xl border border-gray-100 bg-white p-12 text-center text-sm text-gray-500">
            {t('emptyOffers')}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {offers.map((offer) => {
              const endDate = new Date(offer.endAt).toLocaleDateString(
                isRtl ? 'ar-EG' : 'en-US',
                { year: 'numeric', month: 'short', day: 'numeric' }
              );

              return (
                <article
                  key={offer.id}
                  className="rounded-[2rem] border border-gray-100 bg-white p-6 shadow-xs space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-loly-sky/15 px-3 py-0.5 text-[11px] font-bold text-loly-sky">
                          {offer.type === 'PackagePrice'
                            ? t('typePackage')
                            : offer.type === 'BuyGet'
                              ? t('typeBuyGet')
                              : t('typeDiscount')}
                        </span>
                        <span
                          className={`rounded-full px-3 py-0.5 text-[11px] font-bold ${
                            offer.isActive
                              ? 'bg-green-100 text-green-700'
                              : 'bg-gray-100 text-gray-500'
                          }`}
                        >
                          {offer.isActive ? t('active') : t('inactive')}
                        </span>
                      </div>

                      <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 font-serif">
                        <FaTag size={13} className="text-loly-rose shrink-0" />
                        {offer.name}
                      </h2>
                    </div>

                    <div className="rounded-2xl bg-loly-pink/15 px-3 py-1.5 text-sm font-bold text-loly-rose shrink-0">
                      {offer.type === 'PackagePrice' && offer.packagePrice !== null
                        ? `${offer.packagePrice} ${t('egp')}`
                        : offer.type === 'BuyGet'
                          ? `${offer.payQuantity}+${offer.freeQuantity}`
                          : offer.discountType === 'Percentage'
                            ? `${offer.discountValue}%`
                            : `${offer.discountValue} ${t('egp')}`}
                    </div>
                  </div>

                  {offer.description && (
                    <p className="text-xs text-gray-500">{offer.description}</p>
                  )}

                  {offer.type === 'PackagePrice' && offer.packageItems.length > 0 && (
                    <ul className="space-y-1.5 rounded-2xl bg-gray-50 p-3 text-xs">
                      {offer.packageItems.map((item, idx) => (
                        <li
                          key={`${item.productId}-${item.variantId ?? 'any'}-${idx}`}
                          className="flex flex-wrap items-center justify-between gap-2"
                        >
                          <span className="font-medium text-gray-700">
                            {item.productName} ×{item.quantity}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              item.variantId
                                ? 'bg-loly-sky/15 text-loly-sky'
                                : 'bg-loly-pink/25 text-loly-rose'
                            }`}
                          >
                            {item.variantId
                              ? [item.variantColor, item.variantSize]
                                  .filter(Boolean)
                                  .join(' / ') ||
                                item.variantSku ||
                                t('fixedVariantBadge')
                              : t('customerSelectableBadge')}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-100">
                    <span className="inline-flex items-center gap-1.5 text-xs text-gray-400">
                      <FaCalendarAlt size={11} />
                      {t('ends', { date: endDate })}
                    </span>

                    <div className="flex items-center gap-3 text-xs font-bold">
                      <button
                        type="button"
                        disabled={updateOffer.isPending}
                        onClick={() => handleToggleActive(offer)}
                        className="text-gray-500 hover:text-loly-sky transition-colors"
                      >
                        {offer.isActive ? t('deactivate') : t('activate')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setDialogState({ open: true, offer })}
                        className="inline-flex items-center gap-1 text-gray-500 hover:text-loly-sky transition-colors"
                      >
                        <FaEdit size={12} />
                        {t('edit')}
                      </button>
                      <button
                        type="button"
                        disabled={deleteOffer.isPending}
                        onClick={() => handleDelete(offer)}
                        className="inline-flex items-center gap-1 text-gray-500 hover:text-red-500 transition-colors"
                      >
                        <FaTrash size={11} />
                        {t('delete')}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {dialogState.open && (
          <OfferFormDialog
            offer={dialogState.offer}
            onClose={() => setDialogState({ open: false })}
          />
        )}
      </main>
    </div>
  );
}
