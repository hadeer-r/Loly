'use client';

import { useLocale, useTranslations } from 'next-intl';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { useForm } from 'react-hook-form';
import type { SupportAccount } from '../support.types';
import { useUpdateSupportAccount } from '../hooks/useUpdateSupportAccount';
import { updateSupportAccountSchema, type UpdateSupportAccountValues } from '../schemas/support';
import SupportFormFields from './SupportFormFields';

export default function EditSupportAccountForm({ account, onClose }: { account: SupportAccount; onClose: () => void }) {
  const t = useTranslations('AdminSupport');
  const locale = useLocale();
  const { register, handleSubmit, setError, formState: { errors } } = useForm<UpdateSupportAccountValues>({
    resolver: zodResolver(updateSupportAccountSchema),
    defaultValues: { fullName: account.fullName },
  });
  const { mutate, isPending } = useUpdateSupportAccount(setError);
  const onSubmit = handleSubmit((values) => mutate({ id: account.id, values }, { onSuccess: onClose }));

  return (
    <Dialog open onClose={isPending ? undefined : onClose} fullWidth maxWidth="sm">
      <form onSubmit={onSubmit} noValidate dir={locale === 'ar' ? 'rtl' : 'ltr'}>
        <DialogTitle>{t('editTitle')}</DialogTitle>
        <DialogContent dividers>
          <SupportFormFields
            register={(name) => register(name as keyof UpdateSupportAccountValues)}
            errors={{ fullName: errors.fullName?.message }}
          />
          {errors.root?.message && <p className="mt-3 px-2 text-xs text-red-500">{errors.root.message}</p>}
        </DialogContent>
        <DialogActions>
          <button type="button" onClick={onClose} disabled={isPending} className="px-6 py-3 font-bold text-gray-400">{t('cancel')}</button>
          <button type="submit" disabled={isPending} className="rounded-2xl bg-gray-900 px-6 py-3 font-bold text-white disabled:opacity-60">{isPending ? t('saving') : t('saveChanges')}</button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
