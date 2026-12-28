'use client';

import { useQuery } from '@tanstack/react-query';
import { getAdminProductApi } from '../../products/api/product-actions';

export const useOfferProductVariants = (productId: string) => useQuery({
  queryKey: ['admin', 'products', 'detail', productId],
  queryFn: ({ signal }) => getAdminProductApi(productId, signal),
  enabled: Boolean(productId),
  staleTime: 60_000,
});
