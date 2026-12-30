'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { updateAdminDistrictStatusApi } from '../api/shipping.api';
import { adminShippingKeys } from '../utils/shipping.keys';

export const useUpdateDistrictStatus = () => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminShipping');

  return useMutation({
    mutationFn: ({
      districtId,
      isActive,
    }: {
      districtId: string;
      isActive: boolean;
    }) =>
      updateAdminDistrictStatusApi({
        districtId,
        body: { isActive },
      }),
    onSuccess: async () => {
      toast.success(t('statusUpdateSuccess'));
      await queryClient.invalidateQueries({ queryKey: adminShippingKeys.all });
    },
    onError: () => toast.error(t('statusUpdateError')),
  });
};
