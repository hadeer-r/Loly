'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { updateAdminOrderPaymentApi } from '../api/orders.api';
import type { UpdateOrderPaymentRequest } from '../orders.types';
import { orderKeys } from '../utils/orders.keys';

export const useUpdateAdminOrderPayment = () => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminOrders');

  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: UpdateOrderPaymentRequest }) => updateAdminOrderPaymentApi({ id, body }),
    onSuccess: async (_data, { id }) => {
      toast.success(t('details.paymentUpdateSuccess'));
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: orderKeys.all }),
        queryClient.invalidateQueries({ queryKey: orderKeys.details(id) }),
      ]);
    },
    onError: () => toast.error(t('details.paymentUpdateError')),
  });
};
