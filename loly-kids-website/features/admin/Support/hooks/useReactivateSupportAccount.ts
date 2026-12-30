'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { reactivateSupportAccount } from '../api/support.api';
import { supportKeys } from '../utils/support.keys';

export const useReactivateSupportAccount = () => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminSupport');
  return useMutation({
    mutationFn: reactivateSupportAccount,
    onSuccess: () => {
      toast.success(t('reactivatedSuccess'));
      return queryClient.invalidateQueries({ queryKey: supportKeys.all });
    },
  });
};
