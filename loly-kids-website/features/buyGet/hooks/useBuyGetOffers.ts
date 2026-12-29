'use client';

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getBuyGetOffersApi } from '../api/getBuyGetOffers';
import type { BuyGetOffersQuery, BuyGetOffersResponse } from '../buyGet.types';
import { buyGetKeys } from '../utils/buyGet.keys';

export const useBuyGetOffers = (
  query: BuyGetOffersQuery,
  initialData?: BuyGetOffersResponse,
) =>
  useQuery({
    queryKey: buyGetKeys.list(query),
    queryFn: ({ signal }) => getBuyGetOffersApi(query, { signal }),
    initialData,
    placeholderData: keepPreviousData,
    staleTime: 60_000,
  });
