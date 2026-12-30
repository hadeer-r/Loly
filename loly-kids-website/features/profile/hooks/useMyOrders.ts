'use client';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getMyOrdersApi } from '../api/get-my-orders';

export const useMyOrders = (page: number) =>
  useQuery({
    queryKey: ['me', 'orders', page],
    queryFn: ({ signal }) => getMyOrdersApi({ page, signal }), 
    placeholderData: keepPreviousData,
    staleTime: 30_000,
  });