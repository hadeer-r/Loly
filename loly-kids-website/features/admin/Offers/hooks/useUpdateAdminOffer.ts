'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import type { UseFormSetError } from 'react-hook-form';
import { toast } from 'sonner';
import { updateAdminOfferApi } from '../api/offers.api';
import type { UpdateAdminOfferRequest } from '../offers.types';
import type { OfferFormValues } from '../schemas/offer';
import { handleOfferError } from '../utils/handle-offer-error';
import { adminOfferKeys } from '../utils/offers.keys';

export const useUpdateAdminOffer = (setError: UseFormSetError<OfferFormValues>) => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminOffers');

  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: UpdateAdminOfferRequest }) =>
      updateAdminOfferApi({ id, body }),
    meta: { inlineError: true },
    onSuccess: async (_data, { id }) => {
      toast.success(t('updateSuccess'));
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: adminOfferKeys.all }),
        queryClient.invalidateQueries({ queryKey: adminOfferKeys.details(id) }),
      ]);
    },
    onError: (error) => {
      const result = handleOfferError(error, setError, (key) => t(key));
      if (!result.isGlobal) {
        toast.error(t('saveError'));
      }
    },
  });
};
