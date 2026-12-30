'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import type { UseFormSetError } from 'react-hook-form';
import { toast } from 'sonner';
import { createAdminGovernorateApi } from '../api/shipping.api';
import type { CreateGovernorateFormValues } from '../schemas/shipping';
import type { CreateGovernorateRequest } from '../shipping.types';
import { handleShippingError } from '../utils/handle-shipping-error';
import { adminShippingKeys } from '../utils/shipping.keys';

export const useCreateGovernorate = (
  setError: UseFormSetError<CreateGovernorateFormValues>,
) => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminShipping');

  return useMutation({
    mutationFn: (body: CreateGovernorateRequest) =>
      createAdminGovernorateApi({ body }),
    meta: { inlineError: true },
    onSuccess: async () => {
      toast.success(t('createGovernorateSuccess'));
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
