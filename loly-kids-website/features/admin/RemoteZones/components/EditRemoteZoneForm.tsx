'use client';

import { useLocale, useTranslations } from 'next-intl';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { useForm } from 'react-hook-form';
import type { RemoteZone } from '../remote-zones.types';
import { useUpdateRemoteZone } from '../hooks/useUpdateRemoteZone';
import { updateRemoteZoneSchema, type UpdateRemoteZoneValues } from '../schemas/remote-zone';
import RemoteZoneFormFields from './RemoteZoneFormFields';

export default function EditRemoteZoneForm({ zone, onClose }: { zone: RemoteZone; onClose: () => void }) {
  const t = useTranslations('AdminRemoteZones');
  const locale = useLocale();
  const { register, handleSubmit, setError, formState: { errors } } = useForm<UpdateRemoteZoneValues>({
    resolver: zodResolver(updateRemoteZoneSchema),
    defaultValues: { governorate: zone.governorate, district: zone.district ?? '', isActive: zone.isActive },
  });
  const { mutate, isPending } = useUpdateRemoteZone(setError);
  const onSubmit = handleSubmit((values) => mutate({ id: zone.id, values }, { onSuccess: onClose }));

  return (
    <Dialog open onClose={isPending ? undefined : onClose} fullWidth maxWidth="sm">
      <form onSubmit={onSubmit} noValidate dir={locale === 'ar' ? 'rtl' : 'ltr'}>
        <DialogTitle>{t('editTitle')}</DialogTitle>
        <DialogContent dividers>
          <RemoteZoneFormFields
            register={(name) => register(name)}
            errors={{
              governorate: errors.governorate?.message,
              district: errors.district?.message,
              isActive: errors.isActive?.message,
            }}
          />
          {errors.root?.message && <p className="px-2 text-xs text-red-500">{errors.root.message}</p>}
        </DialogContent>
        <DialogActions>
          <button type="button" onClick={onClose} disabled={isPending} className="px-6 py-3 font-bold text-gray-400">{t('cancel')}</button>
          <button type="submit" disabled={isPending} className="rounded-2xl bg-gray-900 px-6 py-3 font-bold text-white disabled:opacity-60">{isPending ? t('saving') : t('saveChanges')}</button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
