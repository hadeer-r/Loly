// hooks/useCart.ts
'use client';
import { isAxiosError } from 'axios';
import { useQuery } from '@tanstack/react-query';
import { getCartApi } from '../api/get-cart';
import { cartKeys } from '../utils/cart.keys';

export const useCart = ({
  skipAuthRefresh = false,
}: {
  skipAuthRefresh?: boolean;
} = {}) =>
  useQuery({
    queryKey: cartKeys.all,
    queryFn: ({ signal }) => getCartApi({ signal, skipAuthRefresh }),
    staleTime: 30_000,
    retry: (failureCount, error) => {
      if (isAxiosError(error)) {
        const status = error.response?.status;
        if (status === 401 || status === 403 || status === 404) {
          return false;
        }
      }
      return failureCount < 2;
    },
  });