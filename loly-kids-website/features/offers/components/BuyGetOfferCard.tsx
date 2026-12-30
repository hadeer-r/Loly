'use client';

import { useLocale, useTranslations } from 'next-intl';
import { FaArrowRight, FaCalendarAlt, FaGift } from 'react-icons/fa';
import { Link } from '../../../i18n/navigation';
import type { PublicOffer } from '../offers.types';

export default function BuyGetOfferCard({ offer }: { offer: PublicOffer }) {
  const t = useTranslations('OffersPage');
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const formattedEndDate = new Date(offer.endAt).toLocaleDateString(
    isRtl ? 'ar-EG' : 'en-US',
    { year: 'numeric', month: 'short', day: 'numeric' }
  );

  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-[2rem] border border-loly-sky/25 bg-white shadow-sm hover:shadow-lg transition-shadow">
      <div className="bg-loly-blue/15 p-6 space-y-3 border-b border-loly-sky/15">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-loly-sky px-3.5 py-1 text-xs font-bold text-white shadow-xs">
            <FaGift size={11} />
            {offer.payQuantity !== null && offer.freeQuantity !== null
              ? t('buyXGetYBadge', {
                  pay: offer.payQuantity,
                  free: offer.freeQuantity,
                })
              : t('buyGetBadge')}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-gray-500">
            <FaCalendarAlt size={11} className="text-loly-sky" />
            {t('validUntil', { date: formattedEndDate })}
          </span>
        </div>

        <h2 className="text-xl md:text-2xl font-bold text-gray-800 font-serif">
          {offer.name}
        </h2>
        {offer.description && (
          <p className="text-sm text-gray-600 leading-relaxed">
            {offer.description}
          </p>
        )}
      </div>

      <div className="p-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs font-semibold text-gray-500">
          {offer.productIds.length > 0
            ? t('eligibleProductsCount', { count: offer.productIds.length })
            : t('shopEligibleProducts')}
        </p>

        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-full bg-loly-sky px-5 py-2.5 text-xs font-bold text-white hover:bg-gray-900 transition-colors"
        >
          {t('shopOffer')}
          <FaArrowRight size={11} className={isRtl ? 'rotate-180' : ''} />
        </Link>
      </div>
    </article>
  );
}
