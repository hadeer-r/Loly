import type { RemoteZoneRequest } from '../remote-zones.types';
import type { CreateRemoteZoneValues, UpdateRemoteZoneValues } from '../schemas/remote-zone';

function commonBody(values: CreateRemoteZoneValues): RemoteZoneRequest {
  return {
    governorate: values.governorate.trim(),
    district: values.district.trim() || null,
    isActive: values.isActive,
  };
}

export function toCreateRemoteZoneBody(values: CreateRemoteZoneValues): RemoteZoneRequest {
  return commonBody(values);
}

export function toUpdateRemoteZoneBody(values: UpdateRemoteZoneValues): RemoteZoneRequest {
  return commonBody(values);
}
