'use client';

import { useQuery } from '@tanstack/react-query';
import {
  getDistrictsByGovernorateApi,
  getGovernoratesApi,
} from '../api/get-locations';

export const locationKeys = {
  governorates: ['locations', 'governorates'] as const,
  districts: (governorateId: string) =>
    ['locations', 'districts', governorateId] as const,
};

export const useGovernorates = () =>
  useQuery({
    queryKey: locationKeys.governorates,
    queryFn: ({ signal }) => getGovernoratesApi(signal),
    staleTime: 5 * 60_000,
  });

export const useDistricts = (governorateId: string) =>
  useQuery({
    queryKey: locationKeys.districts(governorateId),
    queryFn: ({ signal }) => getDistrictsByGovernorateApi(governorateId, signal),
    enabled: Boolean(governorateId),
    staleTime: 5 * 60_000,
  });
