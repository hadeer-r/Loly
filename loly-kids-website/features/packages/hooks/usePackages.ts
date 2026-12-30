'use client';

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getPackagesApi } from '../api/getPackages';
import type { PackagesQuery, PackagesResponse } from '../packages.types';
import { packageKeys } from '../utils/packages.keys';

export const usePackages = (query: PackagesQuery, initialData?: PackagesResponse) =>
  useQuery({
    queryKey: packageKeys.list(query),
    queryFn: ({ signal }) => getPackagesApi(query, { signal }),
    initialData,
    placeholderData: keepPreviousData,
    staleTime: 60_000,
  });
