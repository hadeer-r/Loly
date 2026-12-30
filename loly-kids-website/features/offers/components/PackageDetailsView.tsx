'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  FaArrowLeft,
  FaBoxOpen,
  FaCalendarAlt,
  FaCheckCircle,
  FaExclamationCircle,
  FaShoppingCart,
} from 'react-icons/fa';
import { Link } from '../../../i18n/navigation';
import { toError } from '../../../lib/errors';
import { mediaUrl } from '../../productDetails/utils/media-url';
import { useAddToCart } from '../../cart/hooks/useAddToCart';
import type { PublicOffer } from '../offers.types';
import PackageItemVariantSelector, {
  buildPackageCartPayload,
  getInitialPackageSelections,
  validatePackageSelections,
} from './PackageItemVariantSelector';

export default function PackageDetailsView({ offer }: { offer: PublicOffer }) {
  const t = useTranslations('OffersPage');
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const addToCart = useAddToCart();

  const [selections, setSelections] = useState<Record<number, string | null>>(() =>
    getInitialPackageSelections(offer.packageItems)
  );
  const [previewImages, setPreviewImages] = useState<Record<number, string | null>>({});
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);

  const { isValid, missingIndexes, hasOutOfStockFixed } = validatePackageSelections(
    offer,
    selections
  );

  const formattedEndDate = new Date(offer.endAt).toLocaleDateString(
    isRtl ? 'ar-EG' : 'en-US',
    { year: 'numeric', month: 'short', day: 'numeric' }
  );

  const handleAddPackageToCart = () => {
    setAttemptedSubmit(true);
    if (!isValid || addToCart.isPending) return;

    const payload = buildPackageCartPayload(offer, selections, 1);
    addToCart.mutate(payload);
  };

  return (
    <main
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-[75vh] bg-gradient-to-b from-loly-pink/10 via-white to-white py-10 md:py-16 px-4 md:px-6 text-start"
    >
      <div className="max-w-5xl mx-auto space-y-8">
        <Link
          href="/offers/packages"
          className="inline-flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-loly-rose transition-colors"
        >
          <FaArrowLeft size={11} className={isRtl ? 'rotate-180' : ''} />
          {t('backToPackages')}
        </Link>

        {/* Package Header */}
        <section className="rounded-[2.5rem] border border-loly-pink/25 bg-white p-6 md:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-loly-rose px-3.5 py-1 text-xs font-bold text-white">
                <FaBoxOpen size={11} />
                {t('packagesBadge')}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
                <FaCalendarAlt size={11} className="text-loly-rose" />
                {t('validUntil', { date: formattedEndDate })}
              </span>
            </div>

            <h1 className="text-2xl md:text-4xl font-bold text-gray-800 font-serif">
              {offer.name}
            </h1>
            {offer.description && (
              <p className="text-sm md:text-base text-gray-600 max-w-2xl">
                {offer.description}
              </p>
            )}
          </div>

          {offer.packagePrice !== null && (
            <div className="rounded-3xl bg-loly-pink/15 border border-loly-pink/25 px-6 py-4 text-center shrink-0">
              <p className="text-[11px] font-bold uppercase tracking-widest text-gray-500">
                {t('packagePrice')}
              </p>
              <p className="text-2xl md:text-3xl font-bold text-loly-sky">
                {offer.packagePrice} {t('egp')}
              </p>
            </div>
          )}
        </section>

        {/* Included Products */}
        <section className="space-y-4">
          <h2 className="text-lg md:text-xl font-bold text-gray-800 font-serif">
            {t('includedProducts', { count: offer.packageItems.length })}
          </h2>

          <div className="space-y-5">
            {offer.packageItems.map((item, index) => {
              const isSelectable = item.variantId === null;
              const isMissing = missingIndexes.includes(index);
              const isComplete = isSelectable
                ? !isMissing
                : item.isInStock;

              const displayImage =
                previewImages[index]?.trim() ||
                item.variantImageCardUrl?.trim() ||
                item.primaryImageCardUrl?.trim() ||
                null;

              return (
                <article
                  key={`${item.productId}-${item.variantId ?? 'selectable'}-${index}`}
                  className={`rounded-[2rem] border bg-white p-5 md:p-6 shadow-xs transition-colors ${
                    attemptedSubmit && isMissing
                      ? 'border-amber-400 ring-1 ring-amber-200'
                      : 'border-gray-100'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row gap-5">
                    <Link
                      href={`/products/${item.productId}`}
                      className="relative flex items-center justify-center h-32 w-32 sm:h-36 sm:w-36 shrink-0 overflow-hidden rounded-2xl bg-gray-50 border border-gray-100 self-center sm:self-start"
                    >
                      {displayImage ? (
                        <Image
                          src={mediaUrl(displayImage)}
                          alt={item.productName}
                          fill
                          sizes="144px"
                          className="object-cover"
                        />
                      ) : (
                        <FaBoxOpen className="text-gray-300" size={28} />
                      )}
                    </Link>

                    <div className="flex-1 min-w-0 space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="space-y-1">
                          <Link
                            href={`/products/${item.productId}`}
                            className="text-lg font-bold text-gray-800 font-serif hover:text-loly-rose transition-colors"
                          >
                            {item.productName}
                          </Link>
                          <p className="text-xs font-semibold text-gray-500">
                            {t('quantityInPackage', { count: item.quantity })}
                          </p>
                        </div>

                        {isSelectable && (
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                              isComplete
                                ? 'bg-green-50 text-green-600'
                                : 'bg-amber-50 text-amber-700'
                            }`}
                          >
                            {isComplete ? (
                              <>
                                <FaCheckCircle size={12} />
                                {t('selectionComplete')}
                              </>
                            ) : (
                              <>
                                <FaExclamationCircle size={12} />
                                {t('selectionRequired')}
                              </>
                            )}
                          </span>
                        )}
                      </div>

                      <PackageItemVariantSelector
                        item={item}
                        onSelectVariant={(variantId) =>
                          setSelections((prev) => ({ ...prev, [index]: variantId }))
                        }
                        onPreviewImageChange={(imgUrl) =>
                          setPreviewImages((prev) => ({ ...prev, [index]: imgUrl }))
                        }
                      />

                      {attemptedSubmit && isMissing && (
                        <p
                          role="alert"
                          className="text-xs font-semibold text-amber-700"
                        >
                          {t('pleaseSelectVariantForProduct')}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Add Package to Cart CTA */}
        <section className="rounded-[2rem] border border-gray-100 bg-white p-6 shadow-sm space-y-3">
          {!isValid && (
            <p className="text-xs font-semibold text-amber-700">
              {hasOutOfStockFixed
                ? t('packageItemOutOfStock')
                : t('completeAllSelectionsHint')}
            </p>
          )}

          {addToCart.isError && (
            <p
              role="alert"
              className="rounded-2xl bg-red-50 border border-red-100 px-4 py-3 text-xs font-semibold text-red-600"
            >
              {toError(addToCart.error).message}
            </p>
          )}

          <button
            type="button"
            disabled={!isValid || addToCart.isPending}
            onClick={handleAddPackageToCart}
            className="w-full flex items-center justify-center gap-3 rounded-[2rem] bg-gray-900 py-4 text-base md:text-lg font-bold text-white hover:bg-loly-rose disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            <FaShoppingCart size={16} />
            {addToCart.isPending
              ? t('addingToCart')
              : t('addPackageToCart')}
          </button>
        </section>
      </div>
    </main>
  );
}
