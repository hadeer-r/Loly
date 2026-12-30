'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { updateAdminGovernorateStatusApi } from '../api/shipping.api';
import { adminShippingKeys } from '../utils/shipping.keys';

export const useUpdateGovernorateStatus = () => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminShipping');

  return useMutation({
    mutationFn: ({
      governorateId,
      isActive,
    }: {
      governorateId: string;
      isActive: boolean;
    }) =>
      updateAdminGovernorateStatusApi({
        governorateId,
        body: { isActive },
      }),
    onSuccess: async () => {
      toast.success(t('statusUpdateSuccess'));
      await queryClient.invalidateQueries({ queryKey: adminShippingKeys.all });
    },
    onError: () => toast.error(t('statusUpdateError')),
  });
};
