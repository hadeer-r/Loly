'use client';

import { useLocale, useTranslations } from 'next-intl';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { useForm } from 'react-hook-form';
import { useCreateSupportAccount } from '../hooks/useCreateSupportAccount';
import { createSupportAccountSchema, type CreateSupportAccountValues } from '../schemas/support';
import SupportFormFields from './SupportFormFields';

export default function CreateSupportAccountForm({ onClose }: { onClose: () => void }) {
  const t = useTranslations('AdminSupport');
  const locale = useLocale();
  const { register, handleSubmit, setError, formState: { errors } } = useForm<CreateSupportAccountValues>({
    resolver: zodResolver(createSupportAccountSchema),
    defaultValues: { fullName: '', phone: '', password: '' },
  });
  const { mutate, isPending } = useCreateSupportAccount(setError);
  const onSubmit = handleSubmit((values) => mutate(values, { onSuccess: onClose }));

  return (
    <Dialog open onClose={isPending ? undefined : onClose} fullWidth maxWidth="sm">
      <form onSubmit={onSubmit} noValidate dir={locale === 'ar' ? 'rtl' : 'ltr'}>
        <DialogTitle>{t('createTitle')}</DialogTitle>
        <DialogContent dividers>
          <SupportFormFields
            withPhone
            withPassword
            register={(name) => register(name as keyof CreateSupportAccountValues)}
            errors={{ fullName: errors.fullName?.message, phone: errors.phone?.message, password: errors.password?.message }}
          />
          {errors.root?.message && <p className="mt-3 px-2 text-xs text-red-500">{errors.root.message}</p>}
        </DialogContent>
        <DialogActions>
          <button type="button" onClick={onClose} disabled={isPending} className="px-6 py-3 font-bold text-gray-400">{t('cancel')}</button>
          <button type="submit" disabled={isPending} className="rounded-2xl bg-gray-900 px-6 py-3 font-bold text-white disabled:opacity-60">{isPending ? t('saving') : t('createTitle')}</button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
