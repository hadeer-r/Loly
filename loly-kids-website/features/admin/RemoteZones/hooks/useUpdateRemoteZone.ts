'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UseFormSetError } from 'react-hook-form';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { setFormErrors } from '../../../../lib/set-form-errors';
import { updateRemoteZoneApi } from '../api/remote-zones.api';
import type { UpdateRemoteZoneValues } from '../schemas/remote-zone';
import { remoteZoneKeys } from '../utils/remote-zones.keys';
import { toUpdateRemoteZoneBody } from '../utils/to-body';

export const useUpdateRemoteZone = (
  setError: UseFormSetError<UpdateRemoteZoneValues>
) => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminRemoteZones');

  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: UpdateRemoteZoneValues }) =>
      updateRemoteZoneApi({ id, body: toUpdateRemoteZoneBody(values) }),
    meta: { inlineError: true },
    onSuccess: () => {
      toast.success(t('updatedSuccess'));
      return queryClient.invalidateQueries({ queryKey: remoteZoneKeys.all });
    },
    onError: (error, { values }) => setFormErrors(error, values, setError),
  });
};
