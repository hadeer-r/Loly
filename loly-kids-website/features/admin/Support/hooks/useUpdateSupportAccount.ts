'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UseFormSetError } from 'react-hook-form';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { setFormErrors } from '../../../../lib/set-form-errors';
import { updateSupportAccount } from '../api/support.api';
import type { UpdateSupportAccountValues } from '../schemas/support';
import { supportKeys } from '../utils/support.keys';

export const useUpdateSupportAccount = (setError: UseFormSetError<UpdateSupportAccountValues>) => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminSupport');
  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: UpdateSupportAccountValues }) =>
      updateSupportAccount({ id, body: { supportId: id, fullName: values.fullName.trim() } }),
    meta: { inlineError: true },
    onSuccess: () => {
      toast.success(t('updatedSuccess'));
      return queryClient.invalidateQueries({ queryKey: supportKeys.all });
    },
    onError: (error, { values }) => setFormErrors(error, values, setError),
  });
};
