'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import type { UseFormSetError } from 'react-hook-form';
import { toast } from 'sonner';
import { updateAdminGovernorateRatesApi } from '../api/shipping.api';
import type { UpdateRatesFormValues } from '../schemas/shipping';
import type { UpdateGovernorateRatesRequest } from '../shipping.types';
import { handleShippingError } from '../utils/handle-shipping-error';
import { adminShippingKeys } from '../utils/shipping.keys';

export const useUpdateGovernorateRates = (
  setError: UseFormSetError<UpdateRatesFormValues>,
) => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminShipping');

  return useMutation({
    mutationFn: ({
      governorateId,
      body,
    }: {
      governorateId: string;
      body: UpdateGovernorateRatesRequest;
    }) => updateAdminGovernorateRatesApi({ governorateId, body }),
    meta: { inlineError: true },
    onSuccess: async () => {
      toast.success(t('updateRatesSuccess'));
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
