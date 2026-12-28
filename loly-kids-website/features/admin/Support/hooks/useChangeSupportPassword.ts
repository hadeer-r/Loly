'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UseFormSetError } from 'react-hook-form';
import { useTranslations } from 'next-intl';
import { toast } from 'sonner';
import { setFormErrors } from '../../../../lib/set-form-errors';
import { changeSupportPassword } from '../api/support.api';
import type { ChangeSupportPasswordValues } from '../schemas/support';
import { supportKeys } from '../utils/support.keys';

export const useChangeSupportPassword = (setError: UseFormSetError<ChangeSupportPasswordValues>) => {
  const queryClient = useQueryClient();
  const t = useTranslations('AdminSupport');
  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: ChangeSupportPasswordValues }) =>
      changeSupportPassword({ id, body: { supportId: id, newPassword: values.newPassword } }),
    meta: { inlineError: true },
    onSuccess: () => {
      toast.success(t('passwordChangedSuccess'));
      return queryClient.invalidateQueries({ queryKey: supportKeys.all });
    },
    onError: (error, { values }) => setFormErrors(error, values, setError),
  });
};
