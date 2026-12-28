'use client';

import { useLocale, useTranslations } from 'next-intl';
import governorates from '../../../data/egypt-geo/governorates.json';
import areas from '../../../data/egypt-geo/areas.json';

type Props = {
  governorate: string;
  area: string;
  onGovernorateChange: (value: string) => void;
  onAreaChange: (value: string) => void;
  governorateError?: string;
  areaError?: string;
  idPrefix: string;
};

export default function EgyptLocationFields({ governorate, area, onGovernorateChange, onAreaChange, governorateError, areaError, idPrefix }: Props) {
  const locale = useLocale();
  const t = useTranslations('Checkout');
  const selectedGovernorate = governorates.find((item) => item.name_en === governorate);
  const matchingAreas = selectedGovernorate ? areas.filter((item) => item.governorate_id === selectedGovernorate.id) : [];
  const savedGovernorateIsUnknown = !!governorate && !selectedGovernorate;
  const savedAreaIsUnknown = !!area && !matchingAreas.some((item) => item.name_en === area);

  return (
    <>
      <label htmlFor={`${idPrefix}-governorate`} className="block space-y-1">
        <span className="text-sm font-semibold text-gray-600">{t('governorate')}</span>
        <select id={`${idPrefix}-governorate`} dir={locale === 'ar' ? 'rtl' : 'ltr'} value={governorate} onChange={(event) => onGovernorateChange(event.target.value)} aria-invalid={!!governorateError} className="w-full bg-gray-50 border border-loly-blue/30 rounded-full px-4 py-2 text-sm outline-none focus:border-loly-sky">
          <option value="">{t('selectGovernorate')}</option>
          {savedGovernorateIsUnknown && <option value={governorate}>{governorate}</option>}
          {governorates.map((item) => <option key={item.id} value={item.name_en}>{locale === 'ar' ? item.name_ar : item.name_en}</option>)}
        </select>
        {governorateError && <span className="block text-sm text-red-500">{governorateError}</span>}
      </label>
      <label htmlFor={`${idPrefix}-area`} className="block space-y-1">
        <span className="text-sm font-semibold text-gray-600">{t('area')}</span>
        <select id={`${idPrefix}-area`} dir={locale === 'ar' ? 'rtl' : 'ltr'} value={area} disabled={!governorate} onChange={(event) => onAreaChange(event.target.value)} aria-invalid={!!areaError} className="w-full bg-gray-50 border border-loly-blue/30 rounded-full px-4 py-2 text-sm outline-none focus:border-loly-sky disabled:opacity-60">
          <option value="">{t('selectArea')}</option>
          {savedAreaIsUnknown && <option value={area}>{area}</option>}
          {matchingAreas.map((item) => <option key={item.id} value={item.name_en}>{locale === 'ar' ? item.name_ar : item.name_en}</option>)}
        </select>
        {areaError && <span className="block text-sm text-red-500">{areaError}</span>}
      </label>
    </>
  );
}
