import type { AxiosInstance } from 'axios';
import api from '../../../../axios/apiClient';
import type { RemoteZone, RemoteZoneRequest } from '../remote-zones.types';

const endpoint = 'admin/remote-zones';

export const getRemoteZonesApi = async ({ client = api, signal }: { client?: AxiosInstance; signal?: AbortSignal } = {}) => {
  const response = await client.get<RemoteZone[]>(endpoint, { signal });
  return response.data;
};

export const createRemoteZoneApi = async (body: RemoteZoneRequest) => {
  const response = await api.post<RemoteZone>(endpoint, body);
  return response.data;
};

export const updateRemoteZoneApi = async ({ id, body }: { id: string; body: RemoteZoneRequest }) => {
  const response = await api.put<RemoteZone>(`${endpoint}/${id}`, body);
  return response.data;
};

export const deleteRemoteZoneApi = async (id: string) => {
  await api.delete(`${endpoint}/${id}`);
};
