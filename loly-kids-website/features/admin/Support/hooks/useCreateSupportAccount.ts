'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UseFormSetError } from 'react-hook-form';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { setFormErrors } from '../../../../lib/set-form-errors';
import { createSupportAccount } from '../api/support.api';
import type { CreateSupportAccountValues } from '../schemas/support';
import { supportKeys } from '../utils/support.keys';

export const useCreateSupportAccount = (setError: UseFormSetError<CreateSupportAccountValues>) => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminSupport');
  return useMutation({
    mutationFn: createSupportAccount,
    meta: { inlineError: true },
    onSuccess: () => {
      toast.success(t('createdSuccess'));
      return queryClient.invalidateQueries({ queryKey: supportKeys.all });
    },
    onError: (error, values) => setFormErrors(error, values, setError),
  });
};
