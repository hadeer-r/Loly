'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { deleteRemoteZoneApi } from '../api/remote-zones.api';
import { remoteZoneKeys } from '../utils/remote-zones.keys';

export const useDeleteRemoteZone = () => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminRemoteZones');

  return useMutation({
    mutationFn: deleteRemoteZoneApi,
    onSuccess: () => {
      toast.success(t('deletedSuccess'));
      return queryClient.invalidateQueries({ queryKey: remoteZoneKeys.all });
    },
  });
};
