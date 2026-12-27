'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { createAdminOfferApi } from '../api/offers.api';
import type { CreateAdminOfferRequest } from '../offers.types';
import { adminOfferKeys } from '../utils/offers.keys';

export const useCreateAdminOffer = () => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminOffers');

  return useMutation({
    mutationFn: (body: CreateAdminOfferRequest) => createAdminOfferApi({ body }),
    onSuccess: async () => {
      toast.success(t('createSuccess'));
      await queryClient.invalidateQueries({ queryKey: adminOfferKeys.all });
    },
    onError: () => toast.error(t('saveError')),
  });
};
