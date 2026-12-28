import type { InputHTMLAttributes } from 'react';
import { useTranslations } from 'next-intl';
import SupportField from './SupportField';

type SupportFieldName = 'fullName' | 'phone' | 'password';

export default function SupportFormFields({
  register,
  errors,
  withPhone = false,
  withPassword = false,
}: {
  register: (name: SupportFieldName) => InputHTMLAttributes<HTMLInputElement>;
  errors: Partial<Record<SupportFieldName, string | undefined>>;
  withPhone?: boolean;
  withPassword?: boolean;
}) {
  const t = useTranslations('AdminSupport');
  return (
    <div className="space-y-5">
      <SupportField label={t('fullName')} error={errors.fullName} autoComplete="name" {...register('fullName')} />
      {withPhone && <SupportField label={t('phone')} error={errors.phone} type="tel" autoComplete="tel" {...register('phone')} />}
      {withPassword && <SupportField label={t('password')} error={errors.password} type="password" autoComplete="new-password" {...register('password')} />}
    </div>
  );
}
