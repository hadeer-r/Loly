'use client';

import { useQuery } from '@tanstack/react-query';
import { getRemoteZonesApi } from '../api/remote-zones.api';
import { remoteZoneKeys } from '../utils/remote-zones.keys';

export const useRemoteZones = () => useQuery({
  queryKey: remoteZoneKeys.all,
  queryFn: ({ signal }) => getRemoteZonesApi({ signal }),
  staleTime: 60_000,
});
