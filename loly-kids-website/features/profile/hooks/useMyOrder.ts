// hooks/useMyOrder.ts
'use client';
import { useQuery } from '@tanstack/react-query';
import { getMyOrderApi } from '../api/get-my-order';

export const useMyOrder = (id: string) =>
  useQuery({
    queryKey: ['me', 'orders', 'detail', id],
    queryFn: ({ signal }) => getMyOrderApi(id, signal),
    staleTime: 30_000,
  });