import type { AxiosInstance } from 'axios';
import api from '../../../../axios/apiClient';
import type {
  AddDistrictsRequest,
  CreateGovernorateRequest,
  ShippingGovernorate,
  UpdateGovernorateRatesRequest,
  UpdateShippingStatusRequest,
} from '../shipping.types';

const BASE = 'admin/shipping';

export async function getAdminGovernoratesApi({
  client = api,
  signal,
}: {
  client?: AxiosInstance;
  signal?: AbortSignal;
} = {}) {
  const response = await client.get<ShippingGovernorate[]>(`${BASE}/governorates`, {
    signal,
  });
  return response.data;
}

export async function createAdminGovernorateApi({
  body,
  client = api,
}: {
  body: CreateGovernorateRequest;
  client?: AxiosInstance;
}) {
  await client.post<void>(`${BASE}/governorates`, body);
}

export async function addAdminDistrictsApi({
  governorateId,
  body,
  client = api,
}: {
  governorateId: string;
  body: AddDistrictsRequest;
  client?: AxiosInstance;
}) {
  await client.post<void>(
    `${BASE}/governorates/${encodeURIComponent(governorateId)}/districts`,
    body,
  );
}

export async function updateAdminGovernorateRatesApi({
  governorateId,
  body,
  client = api,
}: {
  governorateId: string;
  body: UpdateGovernorateRatesRequest;
  client?: AxiosInstance;
}) {
  await client.put<void>(
    `${BASE}/governorates/${encodeURIComponent(governorateId)}/rates`,
    body,
  );
}

export async function updateAdminGovernorateStatusApi({
  governorateId,
  body,
  client = api,
}: {
  governorateId: string;
  body: UpdateShippingStatusRequest;
  client?: AxiosInstance;
}) {
  await client.patch<void>(
    `${BASE}/governorates/${encodeURIComponent(governorateId)}/status`,
    body,
  );
}

export async function deleteAdminGovernorateApi({
  governorateId,
  client = api,
}: {
  governorateId: string;
  client?: AxiosInstance;
}) {
  await client.delete<void>(
    `${BASE}/governorates/${encodeURIComponent(governorateId)}`,
  );
}

export async function updateAdminDistrictStatusApi({
  districtId,
  body,
  client = api,
}: {
  districtId: string;
  body: UpdateShippingStatusRequest;
  client?: AxiosInstance;
}) {
  await client.patch<void>(
    `${BASE}/districts/${encodeURIComponent(districtId)}/status`,
    body,
  );
}

export async function deleteAdminDistrictApi({
  districtId,
  client = api,
}: {
  districtId: string;
  client?: AxiosInstance;
}) {
  await client.delete<void>(
    `${BASE}/districts/${encodeURIComponent(districtId)}`,
  );
}
