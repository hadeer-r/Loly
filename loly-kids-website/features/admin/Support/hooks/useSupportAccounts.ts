'use client';

import { useQuery } from '@tanstack/react-query';
import { getSupportAccounts } from '../api/support.api';
import { supportKeys } from '../utils/support.keys';
import type { SupportQuery } from '../support.types';

export const useSupportAccounts = (query: SupportQuery) => useQuery({
  queryKey: supportKeys.list(query),
  queryFn: ({ signal }) => getSupportAccounts({ query, signal }),
  staleTime: 60_000,
});
