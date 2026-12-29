'use client';

import { useTranslations } from 'next-intl';
import type { BuyGetOffer } from '../buyGet.types';
import BuyGetOfferCard from './BuyGetOfferCard';

export default function BuyGetOfferGrid({ offers }: { offers: BuyGetOffer[] }) {
  const t = useTranslations('BuyGet');

  if (!offers.length) {
    return <p className="py-16 text-center text-gray-500">{t('emptyResults')}</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-6 text-start sm:grid-cols-2 md:gap-8 lg:grid-cols-3">
      {offers.map((offer) => (
        <BuyGetOfferCard key={offer.id} offer={offer} />
      ))}
    </div>
  );
}
