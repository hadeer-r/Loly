'use client';

import { useLocale, useTranslations } from 'next-intl';
import { FaChevronDown, FaChevronUp, FaEdit, FaTrash } from 'react-icons/fa';
import type { AdminOffer } from '../offers.types';
import { DiscountType, OfferType } from '../offers.types';
import { isEffectivelyActive } from '../utils/is-effectively-active';
import { OfferDetailsRow } from './OfferDetailsRow';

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
      <table className="w-full min-w-[850px] border-collapse text-start">
        <thead className="bg-gray-900 text-xs uppercase tracking-widest text-white">
          <tr>
            <th className="px-5 py-5 font-serif font-bold">{t('name')}</th>
            <th className="px-5 py-5 font-serif font-bold">{t('offerType')}</th>
            <th className="px-5 py-5 font-serif font-bold">{t('offerValue')}</th>
            <th className="px-5 py-5 font-serif font-bold">{t('endAt')}</th>
            <th className="px-5 py-5 font-serif font-bold">{t('products')}</th>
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

  return (
    <>
      <tr className="transition-colors hover:bg-loly-pink/5">
        <td className="px-5 py-5 font-bold text-gray-800">{offer.name}</td>
        <td className="px-5 py-5">{t(`types.${typeKey(offer.type)}`)}</td>
        <td className="px-5 py-5 font-bold text-loly-sky" dir="ltr">
          {offer.type === OfferType.ProductDiscount
            ? offer.discountType === DiscountType.Percentage ? `${offer.discountValue ?? 0}%` : `${offer.discountValue ?? 0} ${t('currency')}`
            : offer.type === OfferType.BuyGet ? `${offer.payQuantity} + ${offer.freeQuantity}` : `${offer.packagePrice ?? 0} ${t('currency')}`}
        </td>
        <td className="px-5 py-5 text-sm text-gray-500" dir="ltr">
          {new Date(offer.endAt).toLocaleDateString(locale)}
        </td>
        <td className="px-5 py-5 text-sm text-gray-600">
          {offer.type === OfferType.PackagePrice
            ? t('selectedPackageItems', { count: offer.packageItems?.length ?? 0 })
            : t('selectedProducts', { count: offer.productIds?.length ?? 0 })}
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
          <td colSpan={7} className="px-8 py-6">
            <OfferDetailsRow offerId={offer.id} />
          </td>
        </tr>
      )}
    </>
  );
}

function typeKey(type: OfferType) {
  if (type === OfferType.ProductDiscount) return 'productDiscount';
  if (type === OfferType.BuyGet) return 'buyGet';
  return 'packagePrice';
}
