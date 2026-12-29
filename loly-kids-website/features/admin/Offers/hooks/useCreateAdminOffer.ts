'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import type { UseFormSetError } from 'react-hook-form';
import { toast } from 'sonner';
import { createAdminOfferApi } from '../api/offers.api';
import type { CreateAdminOfferRequest } from '../offers.types';
import type { OfferFormValues } from '../schemas/offer';
import { handleOfferError } from '../utils/handle-offer-error';
import { adminOfferKeys } from '../utils/offers.keys';

export const useCreateAdminOffer = (setError: UseFormSetError<OfferFormValues>) => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminOffers');

  return useMutation({
    mutationFn: (body: CreateAdminOfferRequest) => createAdminOfferApi({ body }),
    meta: { inlineError: true },
    onSuccess: async () => {
      toast.success(t('createSuccess'));
      await queryClient.invalidateQueries({ queryKey: adminOfferKeys.all });
    },
    onError: (error) => {
      const result = handleOfferError(error, setError, (key) => t(key));
      if (!result.isGlobal) {
        toast.error(t('saveError'));
      }
    },
  });
};
