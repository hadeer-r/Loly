'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { deleteSupportAccount } from '../api/support.api';
import { supportKeys } from '../utils/support.keys';

export const useDeleteSupportAccount = () => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminSupport');
  return useMutation({
    mutationFn: deleteSupportAccount,
    onSuccess: () => {
      toast.success(t('deletedSuccess'));
      return queryClient.invalidateQueries({ queryKey: supportKeys.all });
    },
  });
};
