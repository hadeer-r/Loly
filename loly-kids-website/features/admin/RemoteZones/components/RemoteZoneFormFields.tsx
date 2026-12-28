import type { InputHTMLAttributes } from 'react';
import { useTranslations } from 'next-intl';
import RemoteZoneField from './RemoteZoneField';

type FieldName = 'governorate' | 'district' | 'isActive';

export default function RemoteZoneFormFields({ register, errors }: {
  register: (name: FieldName) => InputHTMLAttributes<HTMLInputElement>;
  errors: Partial<Record<FieldName, string | undefined>>;
}) {
  const t = useTranslations('AdminRemoteZones');
  return (
    <div className="space-y-5">
      <RemoteZoneField label={t('governorate')} error={errors.governorate} {...register('governorate')} />
      <RemoteZoneField label={t('district')} error={errors.district} {...register('district')} />
      <div>
        <label className="flex items-center gap-2 text-sm text-gray-600">
          <input type="checkbox" {...register('isActive')} />
          {t('active')}
        </label>
        {errors.isActive && <p className="px-2 text-xs text-red-500">{errors.isActive}</p>}
      </div>
    </div>
  );
}
