'use client';

import { useQuery } from '@tanstack/react-query';
import { getAdminOfferDetailsApi } from '../api/offers.api';
import { adminOfferKeys } from '../utils/offers.keys';

export const useAdminOfferDetails = (id: string, enabled = true) =>
  useQuery({
    queryKey: adminOfferKeys.details(id),
    queryFn: ({ signal }) => getAdminOfferDetailsApi({ id, signal }),
    enabled: Boolean(id) && enabled,
    staleTime: 60_000,
  });
