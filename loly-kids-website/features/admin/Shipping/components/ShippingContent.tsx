'use client';

import { useTranslations } from 'next-intl';
import type { ShippingDistrict, ShippingGovernorate } from '../shipping.types';
import { GovernoratesTable } from './GovernoratesTable';

interface ShippingContentProps {
  governorates: ShippingGovernorate[];
  isLoading: boolean;
  isError: boolean;
  search: string;
  expandedGovernorateId: string | null;
  updatingGovernorateId: string | null;
  updatingDistrictId: string | null;
  onRetry: () => void;
  onToggleExpand: (governorateId: string) => void;
  onToggleGovernorateStatus: (governorate: ShippingGovernorate) => void;
  onAddDistricts: (governorate: ShippingGovernorate) => void;
  onEditRates: (governorate: ShippingGovernorate) => void;
  onDeleteGovernorate: (governorate: ShippingGovernorate) => void;
  onToggleDistrictStatus: (district: ShippingDistrict) => void;
  onDeleteDistrict: (district: ShippingDistrict) => void;
}

export function ShippingContent({
  governorates,
  isLoading,
  isError,
  search,
  expandedGovernorateId,
  updatingGovernorateId,
  updatingDistrictId,
  onRetry,
  onToggleExpand,
  onToggleGovernorateStatus,
  onAddDistricts,
  onEditRates,
  onDeleteGovernorate,
  onToggleDistrictStatus,
  onDeleteDistrict,
}: ShippingContentProps) {
  const t = useTranslations('AdminShipping');

  if (isLoading) {
    return (
      <div className="p-12 text-center text-sm text-gray-400">
        {t('loading')}
      </div>
    );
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

  if (governorates.length === 0) {
    return (
      <div className="p-12 text-center">
        <p className="font-semibold text-gray-700">
          {search ? t('noMatchingGovernorates') : t('noGovernorates')}
        </p>
      </div>
    );
  }

  return (
    <GovernoratesTable
      governorates={governorates}
      expandedGovernorateId={expandedGovernorateId}
      updatingGovernorateId={updatingGovernorateId}
      updatingDistrictId={updatingDistrictId}
      onToggleExpand={onToggleExpand}
      onToggleGovernorateStatus={onToggleGovernorateStatus}
      onAddDistricts={onAddDistricts}
      onEditRates={onEditRates}
      onDeleteGovernorate={onDeleteGovernorate}
      onToggleDistrictStatus={onToggleDistrictStatus}
      onDeleteDistrict={onDeleteDistrict}
    />
  );
}
