'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { updateAdminOrderStatusApi } from '../api/orders.api';
import type { UpdateOrderStatusRequest } from '../orders.types';
import { orderKeys } from '../utils/orders.keys';

export const useUpdateAdminOrderStatus = () => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminOrders');

  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: UpdateOrderStatusRequest }) => updateAdminOrderStatusApi({ id, body }),
    onSuccess: async (_data, { id }) => {
      toast.success(t('details.statusUpdateSuccess'));
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: orderKeys.all }),
        queryClient.invalidateQueries({ queryKey: orderKeys.details(id) }),
      ]);
    },
    onError: () => toast.error(t('details.statusUpdateError')),
  });
};
