'use client';

import { useLocale, useTranslations } from 'next-intl';
import { FaChevronDown, FaChevronUp, FaEdit, FaTrash } from 'react-icons/fa';
import type { AdminOffer } from '../offers.types';
import { isEffectivelyActive } from '../utils/is-effectively-active';
import { OFFER_TYPE_TRANSLATION_KEY, isPercentageDiscount } from '../utils/offer-type';
import { OfferDetailsRow } from './OfferDetailsRow';
import { formatDate } from '../utils/formatDate';

interface OffersTableProps {
  offers: AdminOffer[];
  expandedOfferId: string | null;
  onToggleDetails: (id: string) => void;
  onEdit: (offer: AdminOffer) => void;
  onDelete: (offer: AdminOffer) => void;
}

export function OffersTable({
  offers,
  expandedOfferId,
  onToggleDetails,
  onEdit,
  onDelete,
}: OffersTableProps) {
  const locale = useLocale();
  const t = useTranslations('AdminOffers');

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] border-collapse text-start">
        <thead className="bg-gray-900 text-xs uppercase tracking-widest text-white">
          <tr>
            <th className="px-5 py-5 font-serif font-bold">{t('name')}</th>
            <th className="px-5 py-5 font-serif font-bold">{t('offerType')}</th>
            <th className="px-5 py-5 font-serif font-bold">{t('offerValue')}</th>
            <th className="px-5 py-5 font-serif font-bold">{t('endAt')}</th>
            <th className="px-5 py-5 font-serif font-bold">{t('status')}</th>
            <th className="px-5 py-5 text-center font-serif font-bold">{t('actions')}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {offers.map((offer) => {
            const isExpanded = expandedOfferId === offer.id;
            const effectivelyActive = isEffectivelyActive(offer);
            const statusLabel = effectivelyActive ? t('active') : t('inactive');

            return (
              <OfferTableRows
                key={offer.id}
                offer={offer}
                isExpanded={isExpanded}
                statusLabel={statusLabel}
                effectivelyActive={effectivelyActive}
                locale={locale}
                onToggleDetails={onToggleDetails}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function OfferTableRows({
  offer,
  isExpanded,
  statusLabel,
  effectivelyActive,
  locale,
  onToggleDetails,
  onEdit,
  onDelete,
}: {
  offer: AdminOffer;
  isExpanded: boolean;
  statusLabel: string;
  effectivelyActive: boolean;
  locale: string;
  onToggleDetails: (id: string) => void;
  onEdit: (offer: AdminOffer) => void;
  onDelete: (offer: AdminOffer) => void;
}) {
  const t = useTranslations('AdminOffers');
  const typeLabel = OFFER_TYPE_TRANSLATION_KEY[offer.type]
    ? t(OFFER_TYPE_TRANSLATION_KEY[offer.type])
    : offer.type;

  const valueDisplay =
    offer.type === 'ProductDiscount'
      ? isPercentageDiscount(offer.discountType)
        ? `${offer.discountValue ?? 0}%`
        : `${offer.discountValue ?? 0} ${t('currency')}`
      : offer.type === 'BuyGet'
        ? `${offer.payQuantity ?? 0} + ${offer.freeQuantity ?? 0}`
        : `${offer.packagePrice ?? 0} ${t('currency')}`;

  return (
    <>
      <tr className="transition-colors hover:bg-loly-pink/5">
        <td className="px-5 py-5 font-bold text-gray-800">{offer.name}</td>
        <td className="px-5 py-5">{typeLabel}</td>
        <td className="px-5 py-5 font-bold text-loly-sky" >
          {valueDisplay}
        </td>
        <td className="px-5 py-5 text-sm text-gray-500" >
           {formatDate(offer.endAt,locale)}
        </td>
        <td className="px-5 py-5">
          <span
            className={`rounded-full px-3 py-1 text-[10px] font-bold ${effectivelyActive ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'}`}
          >
            {statusLabel}
          </span>
        </td>
        <td className="px-5 py-5">
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onToggleDetails(offer.id)}
              aria-label={t(isExpanded ? 'hideDetails' : 'showDetails')}
              className="text-gray-400 transition-colors hover:text-loly-sky"
            >
              {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
            </button>
            <button
              type="button"
              onClick={() => onEdit(offer)}
              className="flex items-center gap-1 text-xs font-bold text-gray-400 transition-colors hover:text-loly-sky"
            >
              <FaEdit />
              {t('editOffer')}
            </button>
            <button
              type="button"
              onClick={() => onDelete(offer)}
              className="flex items-center gap-1 text-xs font-bold text-gray-400 transition-colors hover:text-red-500"
            >
              <FaTrash />
              {t('deleteOffer')}
            </button>
          </div>
        </td>
      </tr>
      {isExpanded && (
        <tr className="bg-gray-50">
          <td colSpan={6} className="px-8 py-6">
            <OfferDetailsRow offerId={offer.id} />
          </td>
        </tr>
      )}
    </>
  );
}
