'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { deleteAdminDistrictApi } from '../api/shipping.api';
import { adminShippingKeys } from '../utils/shipping.keys';

export const useDeleteDistrict = () => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminShipping');

  return useMutation({
    mutationFn: (districtId: string) => deleteAdminDistrictApi({ districtId }),
    onSuccess: async () => {
      toast.success(t('deleteDistrictSuccess'));
      await queryClient.invalidateQueries({ queryKey: adminShippingKeys.all });
    },
    onError: () => toast.error(t('deleteError')),
  });
};
