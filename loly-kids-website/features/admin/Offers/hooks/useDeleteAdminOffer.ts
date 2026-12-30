'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { deleteAdminOfferApi } from '../api/offers.api';
import { adminOfferKeys } from '../utils/offers.keys';

export const useDeleteAdminOffer = () => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminOffers');

  return useMutation({
    mutationFn: (id: string) => deleteAdminOfferApi({ id }),
    onSuccess: async () => {
      toast.success(t('deactivateSuccess'));
      await queryClient.invalidateQueries({ queryKey: adminOfferKeys.all });
    },
    onError: () => toast.error(t('deactivateError')),
  });
};
