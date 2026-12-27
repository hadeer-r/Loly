'use client';

import { useTranslations } from 'next-intl';
import type { AdminOffer } from '../offers.types';
import { OffersTable } from './OffersTable';

interface OffersContentProps {
  offers: AdminOffer[];
  isLoading: boolean;
  isError: boolean;
  search: string;
  onRetry: () => void;
  onEdit: (offer: AdminOffer) => void;
  onDelete: (offer: AdminOffer) => void;
  expandedOfferId: string | null;
  onToggleDetails: (id: string) => void;
}

export function OffersContent({
  offers,
  isLoading,
  isError,
  search,
  onRetry,
  onEdit,
  onDelete,
  expandedOfferId,
  onToggleDetails,
}: OffersContentProps) {
  const t = useTranslations('AdminOffers');

  if (isLoading) {
    return <div className="p-12 text-center text-sm text-gray-400">{t('loadingOffers')}</div>;
  }

  if (isError) {
    return (
      <div className="p-12 text-center">
        <p className="font-semibold text-red-500">{t('loadError')}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 text-sm font-bold text-loly-sky hover:underline"
        >
          {t('tryAgain')}
        </button>
      </div>
    );
  }

  if (offers.length === 0) {
    return (
      <div className="p-12 text-center">
        <p className="font-semibold text-gray-700">
          {search ? t('noMatchingOffers') : t('noOffers')}
        </p>
      </div>
    );
  }

  return (
    <OffersTable
      offers={offers}
      expandedOfferId={expandedOfferId}
      onToggleDetails={onToggleDetails}
      onEdit={onEdit}
      onDelete={onDelete}
    />
  );
}
