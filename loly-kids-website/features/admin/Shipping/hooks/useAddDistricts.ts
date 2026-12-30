'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import type { UseFormSetError } from 'react-hook-form';
import { toast } from 'sonner';
import { addAdminDistrictsApi } from '../api/shipping.api';
import type { AddDistrictsFormValues } from '../schemas/shipping';
import type { AddDistrictsRequest } from '../shipping.types';
import { handleShippingError } from '../utils/handle-shipping-error';
import { adminShippingKeys } from '../utils/shipping.keys';

export const useAddDistricts = (
  setError: UseFormSetError<AddDistrictsFormValues>,
) => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminShipping');

  return useMutation({
    mutationFn: ({
      governorateId,
      body,
    }: {
      governorateId: string;
      body: AddDistrictsRequest;
    }) => addAdminDistrictsApi({ governorateId, body }),
    meta: { inlineError: true },
    onSuccess: async () => {
      toast.success(t('addDistrictsSuccess'));
      await queryClient.invalidateQueries({ queryKey: adminShippingKeys.all });
    },
    onError: (error) => {
      const result = handleShippingError(error, setError, (key) => t(key));
      if (!result.isGlobal) {
        toast.error(t('saveError'));
      }
    },
  });
};
