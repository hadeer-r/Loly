'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { deleteAdminGovernorateApi } from '../api/shipping.api';
import { adminShippingKeys } from '../utils/shipping.keys';

export const useDeleteGovernorate = () => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminShipping');

  return useMutation({
    mutationFn: (governorateId: string) =>
      deleteAdminGovernorateApi({ governorateId }),
    onSuccess: async () => {
      toast.success(t('deleteGovernorateSuccess'));
      await queryClient.invalidateQueries({ queryKey: adminShippingKeys.all });
    },
    onError: () => toast.error(t('deleteError')),
  });
};
