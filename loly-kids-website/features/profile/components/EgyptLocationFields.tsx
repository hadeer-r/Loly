'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useDistricts, useGovernorates } from '../hooks/useLocations';

type Props = {
  governorateId: string;
  districtId: string;
  onGovernorateChange: (value: string) => void;
  onDistrictChange: (value: string) => void;
  governorateError?: string;
  districtError?: string;
  idPrefix: string;
};

export default function EgyptLocationFields({
  governorateId,
  districtId,
  onGovernorateChange,
  onDistrictChange,
  governorateError,
  districtError,
  idPrefix,
}: Props) {
  const locale = useLocale();
  const t = useTranslations('Checkout');
  const governoratesQuery = useGovernorates();
  const districtsQuery = useDistricts(governorateId);

  const governorates = governoratesQuery.data ?? [];
  const availableDistricts = (districtsQuery.data ?? []).filter(
    (item) => item.shippingStatus === 'Available',
  );

  const localizedName = (item: { nameAr: string; nameEn: string }) =>
    locale === 'ar' ? item.nameAr : item.nameEn;

  const districtPlaceholder = !governorateId
    ? t('selectArea')
    : districtsQuery.isLoading
      ? t('loadingAreas')
      : availableDistricts.length === 0
        ? t('noAvailableAreas')
        : t('selectArea');

  return (
    <>
      <label htmlFor={`${idPrefix}-governorate`} className="block space-y-1">
        <span className="text-sm font-semibold text-gray-600">{t('governorate')}</span>
        <select
          id={`${idPrefix}-governorate`}
          dir={locale === 'ar' ? 'rtl' : 'ltr'}
          value={governorateId}
          disabled={governoratesQuery.isLoading || governoratesQuery.isError}
          onChange={(event) => onGovernorateChange(event.target.value)}
          aria-invalid={!!governorateError}
          className="w-full bg-gray-50 border border-loly-blue/30 rounded-full px-4 py-2 text-sm outline-none focus:border-loly-sky disabled:opacity-60"
        >
          <option value="">
            {governoratesQuery.isLoading
              ? t('loadingGovernorates')
              : governorates.length === 0 && !governoratesQuery.isError
                ? t('noGovernorates')
                : t('selectGovernorate')}
          </option>
          {governorates.map((item) => (
            <option key={item.id} value={item.id}>
              {localizedName(item)}
            </option>
          ))}
        </select>
        {governoratesQuery.isError && (
          <span className="block text-xs text-red-500">
            {t('governoratesLoadError')}{' '}
            <button
              type="button"
              onClick={() => void governoratesQuery.refetch()}
              className="font-bold underline"
            >
              {t('tryAgain')}
            </button>
          </span>
        )}
        {governorateError && (
          <span className="block text-sm text-red-500">{governorateError}</span>
        )}
      </label>

      <label htmlFor={`${idPrefix}-area`} className="block space-y-1">
        <span className="text-sm font-semibold text-gray-600">{t('area')}</span>
        <select
          id={`${idPrefix}-area`}
          dir={locale === 'ar' ? 'rtl' : 'ltr'}
          value={districtId}
          disabled={
            !governorateId ||
            districtsQuery.isLoading ||
            districtsQuery.isError ||
            availableDistricts.length === 0
          }
          onChange={(event) => onDistrictChange(event.target.value)}
          aria-invalid={!!districtError}
          className="w-full bg-gray-50 border border-loly-blue/30 rounded-full px-4 py-2 text-sm outline-none focus:border-loly-sky disabled:opacity-60"
        >
          <option value="">{districtPlaceholder}</option>
          {availableDistricts.map((item) => (
            <option key={item.id} value={item.id}>
              {localizedName(item)}
            </option>
          ))}
        </select>
        {governorateId && districtsQuery.isError && (
          <span className="block text-xs text-red-500">
            {t('areasLoadError')}{' '}
            <button
              type="button"
              onClick={() => void districtsQuery.refetch()}
              className="font-bold underline"
            >
              {t('tryAgain')}
            </button>
          </span>
        )}
        {districtError && (
          <span className="block text-sm text-red-500">{districtError}</span>
        )}
      </label>
    </>
  );
}
