'use client';

import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { FaBoxOpen, FaCalendarAlt, FaShoppingCart } from 'react-icons/fa';
import { Link } from '../../../i18n/navigation';
import { mediaUrl } from '../../productDetails/utils/media-url';
import { CART_ITEM_TYPE } from '../../cart/cart.types';
import { useAddToCart } from '../../cart/hooks/useAddToCart';
import type { PublicOffer } from '../offers.types';

export default function PackageOfferCard({ offer }: { offer: PublicOffer }) {
  const t = useTranslations('OffersPage');
  const locale = useLocale();
  const addToCart = useAddToCart();

  const hasCustomerSelectableItems = offer.packageItems.some(
    (item) => item.variantId === null
  );
  const allInStock =
    offer.packageItems.length > 0 &&
    offer.packageItems.every((item) => item.isInStock);

  const formattedEndDate = new Date(offer.endAt).toLocaleDateString(
    locale === 'ar' ? 'ar-EG' : 'en-US',
    { year: 'numeric', month: 'short', day: 'numeric' }
  );

  return (
    <article className="flex flex-col overflow-hidden rounded-[2rem] border border-gray-100 bg-white shadow-sm hover:shadow-lg transition-shadow">
      <div className="bg-loly-pink/15 p-6 flex flex-wrap items-start justify-between gap-4 border-b border-loly-pink/20">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-loly-rose shadow-xs">
            <FaBoxOpen size={11} />
            {t('packagesBadge')}
          </span>
          <h2 className="text-xl md:text-2xl font-bold text-gray-800 font-serif">
            {offer.name}
          </h2>
          {offer.description && (
            <p className="text-sm text-gray-600">{offer.description}</p>
          )}
        </div>

        {offer.packagePrice !== null && (
          <div className="rounded-2xl bg-white px-4 py-2.5 text-center shadow-xs border border-loly-pink/20 shrink-0">
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
              {t('packagePrice')}
            </p>
            <p className="text-xl font-bold text-loly-sky">
              {offer.packagePrice} {t('egp')}
            </p>
          </div>
        )}
      </div>

      <div className="flex-1 p-6 space-y-4">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span className="font-semibold text-gray-700">
            {t('includedProducts', { count: offer.packageItems.length })}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <FaCalendarAlt size={11} className="text-loly-rose" />
            {t('validUntil', { date: formattedEndDate })}
          </span>
        </div>

        <ul className="space-y-3">
          {offer.packageItems.map((item, idx) => {
            const thumb = item.variantImageCardUrl || item.primaryImageCardUrl;
            const variantDetails = [item.variantColor, item.variantSize]
              .filter(Boolean)
              .join(' • ');

            return (
              <li
                key={`${item.productId}-${item.variantId ?? 'any'}-${idx}`}
                className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50/70 p-3"
              >
                <Link
                  href={`/products/${item.productId}`}
                  className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-white border border-gray-100"
                >
                  {thumb && (
                    <Image
                      src={mediaUrl(thumb)}
                      alt={item.productName}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  )}
                </Link>

                <div className="min-w-0 flex-1 space-y-1">
                  <Link
                    href={`/products/${item.productId}`}
                    className="block truncate font-bold text-sm text-gray-800 hover:text-loly-rose transition-colors"
                  >
                    {item.productName}
                  </Link>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-full bg-white px-2.5 py-0.5 font-semibold text-gray-600 border border-gray-200">
                      ×{item.quantity}
                    </span>

                    {item.variantId ? (
                      <span className="rounded-full bg-loly-sky/15 px-2.5 py-0.5 font-semibold text-loly-sky">
                        {variantDetails || item.variantSku || t('fixedVariant')}
                      </span>
                    ) : (
                      <span className="rounded-full bg-loly-pink/20 px-2.5 py-0.5 font-semibold text-loly-rose">
                        {t('customerSelectableVariant')}
                      </span>
                    )}

                    {!item.isInStock && (
                      <span className="rounded-full bg-red-50 px-2.5 py-0.5 font-semibold text-red-500">
                        {t('outOfStock')}
                      </span>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="p-6 pt-0 space-y-2.5">
        {hasCustomerSelectableItems ? (
          <Link
            href={`/offers/packages/${offer.id}`}
            className="w-full flex items-center justify-center gap-2.5 rounded-2xl bg-loly-rose py-3.5 text-sm font-bold text-white hover:bg-gray-900 transition-colors"
          >
            <FaBoxOpen size={14} />
            {t('selectOptionsAndBuy')}
          </Link>
        ) : (
          <>
            <button
              type="button"
              disabled={!allInStock || addToCart.isPending}
              onClick={() =>
                addToCart.mutate({
                  itemType: CART_ITEM_TYPE.Package,
                  productId: null,
                  variantId: null,
                  packageOfferId: offer.id,
                  quantity: 1,
                  packageItemSelections: [],
                })
              }
              className="w-full flex items-center justify-center gap-2.5 rounded-2xl bg-gray-900 py-3.5 text-sm font-bold text-white hover:bg-loly-rose disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              <FaShoppingCart size={14} />
              {allInStock ? t('addPackageToCart') : t('outOfStock')}
            </button>
            <Link
              href={`/offers/packages/${offer.id}`}
              className="block w-full text-center text-xs font-bold text-gray-500 hover:text-loly-rose transition-colors py-1"
            >
              {t('viewPackageDetails')}
            </Link>
          </>
        )}
      </div>
    </article>
  );
}
