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
  const response = await client.post('admin/offers', body);
  return response.data;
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
  const response = await client.put(`admin/offers/${encodeURIComponent(id)}`, body);
  return response.data;
}

export async function deleteAdminOfferApi({
  id,
  client = api,
}: {
  id: string;
  client?: AxiosInstance;
}) {
  const response = await client.delete(`admin/offers/${encodeURIComponent(id)}`);
  return response.data;
}
