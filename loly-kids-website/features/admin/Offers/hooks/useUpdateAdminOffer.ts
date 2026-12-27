'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { updateAdminOfferApi } from '../api/offers.api';
import type { UpdateAdminOfferRequest } from '../offers.types';
import { adminOfferKeys } from '../utils/offers.keys';

export const useUpdateAdminOffer = () => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminOffers');

  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: UpdateAdminOfferRequest }) =>
      updateAdminOfferApi({ id, body }),
    onSuccess: async (_data, { id }) => {
      toast.success(t('updateSuccess'));
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: adminOfferKeys.all }),
        queryClient.invalidateQueries({ queryKey: adminOfferKeys.details(id) }),
      ]);
    },
    onError: () => toast.error(t('saveError')),
  });
};
