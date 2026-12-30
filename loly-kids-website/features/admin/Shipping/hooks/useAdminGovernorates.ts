'use client';

import { useQuery } from '@tanstack/react-query';
import { getAdminGovernoratesApi } from '../api/shipping.api';
import { adminShippingKeys } from '../utils/shipping.keys';

export const useAdminGovernorates = () =>
  useQuery({
    queryKey: adminShippingKeys.governorates(),
    queryFn: ({ signal }) => getAdminGovernoratesApi({ signal }),
    staleTime: 60_000,
  });
