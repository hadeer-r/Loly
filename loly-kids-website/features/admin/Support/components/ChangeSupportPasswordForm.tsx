'use client';

import { useLocale, useTranslations } from 'next-intl';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { useForm } from 'react-hook-form';
import type { SupportAccount } from '../support.types';
import { useChangeSupportPassword } from '../hooks/useChangeSupportPassword';
import { changeSupportPasswordSchema, type ChangeSupportPasswordValues } from '../schemas/support';
import SupportField from './SupportField';

export default function ChangeSupportPasswordForm({ account, onClose }: { account: SupportAccount; onClose: () => void }) {
  const t = useTranslations('AdminSupport');
  const locale = useLocale();
  const { register, handleSubmit, setError, formState: { errors } } = useForm<ChangeSupportPasswordValues>({
    resolver: zodResolver(changeSupportPasswordSchema),
    defaultValues: { newPassword: '' },
  });
  const { mutate, isPending } = useChangeSupportPassword(setError);
  const onSubmit = handleSubmit((values) => mutate({ id: account.id, values }, { onSuccess: onClose }));

  return (
    <Dialog open onClose={isPending ? undefined : onClose} fullWidth maxWidth="sm">
      <form onSubmit={onSubmit} noValidate dir={locale === 'ar' ? 'rtl' : 'ltr'}>
        <DialogTitle>{t('changePasswordTitle')}</DialogTitle>
        <DialogContent dividers className="space-y-5">
          <p className="mb-4 text-sm text-gray-500">{account.fullName}</p>
          <SupportField label={t('newPassword')} error={errors.newPassword?.message} type="password" autoComplete="new-password" {...register('newPassword')} />
          {errors.root?.message && <p className="px-2 text-xs text-red-500">{errors.root.message}</p>}
        </DialogContent>
        <DialogActions>
          <button type="button" onClick={onClose} disabled={isPending} className="px-6 py-3 font-bold text-gray-400">{t('cancel')}</button>
          <button type="submit" disabled={isPending} className="rounded-2xl bg-gray-900 px-6 py-3 font-bold text-white disabled:opacity-60">{isPending ? t('saving') : t('changePassword')}</button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
