'use client';

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getAdminOffersApi } from '../api/offers.api';
import type { OffersQuery } from '../offers.types';
import { adminOfferKeys } from '../utils/offers.keys';

export const useAdminOffers = (query: OffersQuery) =>
  useQuery({
    queryKey: adminOfferKeys.list(query),
    queryFn: ({ signal }) => getAdminOffersApi({ query, signal }),
    placeholderData: keepPreviousData,
    staleTime: 60_000,
  });
