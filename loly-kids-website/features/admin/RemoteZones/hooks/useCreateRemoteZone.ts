'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { createRemoteZoneApi } from '../api/remote-zones.api';
import type { RemoteZoneRequest } from '../remote-zones.types';
import { remoteZoneKeys } from '../utils/remote-zones.keys';
import { setFormErrors } from '../../../../lib/set-form-errors';
import { UseFormSetError } from 'react-hook-form';
import { CreateRemoteZoneValues } from '../schemas/remote-zone';

export const useCreateRemoteZone = (setError: UseFormSetError<CreateRemoteZoneValues>) => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminRemoteZones');
  return useMutation({
    mutationFn: (body: CreateRemoteZoneValues) => createRemoteZoneApi(body),
    onSuccess: async () => {
      toast.success(t('createdSuccess'));
      await queryClient.invalidateQueries({ queryKey: remoteZoneKeys.all });
    },
     onError: (error, values) => setFormErrors(error, values, setError),
  });
};
