import type { AxiosInstance } from 'axios';
import api from '../../../../axios/apiClient';
import type {
  AdminOfferDetails,
  AdminOffersResponse,
  CreateAdminOfferRequest,
  OffersQuery,
  UpdateAdminOfferRequest,
} from '../offers.types';

export async function getAdminOffersApi({
  client = api,
  query,
  signal,
}: {
  client?: AxiosInstance;
  query: OffersQuery;
  signal?: AbortSignal;
}) {
  const response = await client.get<AdminOffersResponse>('admin/offers', {
    params: { page: query.page, pageSize: query.pageSize },
    signal,
  });
  return response.data;
}

export async function getAdminOfferDetailsApi({
  id,
  client = api,
  signal,
}: {
  id: string;
  client?: AxiosInstance;
  signal?: AbortSignal;
}) {
  const response = await client.get<AdminOfferDetails>(
    `admin/offers/${encodeURIComponent(id)}`,
    { signal },
  );
  return response.data;
}

export async function createAdminOfferApi({
  body,
  client = api,
}: {
  body: CreateAdminOfferRequest;
  client?: AxiosInstance;
}) {
  await client.post<void>('admin/offers', body);
}

export async function updateAdminOfferApi({
  id,
  body,
  client = api,
}: {
  id: string;
  body: UpdateAdminOfferRequest;
  client?: AxiosInstance;
}) {
  await client.put<void>(`admin/offers/${encodeURIComponent(id)}`, body);
}

export async function deleteAdminOfferApi({
  id,
  client = api,
}: {
  id: string;
  client?: AxiosInstance;
}) {
  await client.delete<void>(`admin/offers/${encodeURIComponent(id)}`);
}
