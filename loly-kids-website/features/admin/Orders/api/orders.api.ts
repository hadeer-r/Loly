import type { AxiosInstance, AxiosResponse } from 'axios';
import api from '../../../../axios/apiClient';
import type {
  AdminOrderDetails,
  AdminOrdersResponse,
  ExportOrdersRequest,
  OrdersQuery,
  UpdateOrderPaymentRequest,
  UpdateOrderStatusRequest,
} from '../orders.types';

export async function getAdminOrdersApi({ client = api, query, signal }: { client?: AxiosInstance; query: OrdersQuery; signal?: AbortSignal }) {
  const response = await client.get<AdminOrdersResponse>('admin/orders', {
    params: { page: query.page, pageSize: query.pageSize },
    signal,
  });
  return response.data;
}

export async function getAdminOrderDetailsApi({ client = api, id, signal }: { client?: AxiosInstance; id: string; signal?: AbortSignal }) {
  const response = await client.get<AdminOrderDetails>(`admin/orders/${encodeURIComponent(id)}`, { signal });
  return response.data;
}

export async function updateAdminOrderStatusApi({ id, body, client = api }: { id: string; body: UpdateOrderStatusRequest; client?: AxiosInstance }) {
  const response = await client.put(`admin/orders/${encodeURIComponent(id)}/status`, body);
  return response.data;
}

export async function updateAdminOrderPaymentApi({ id, body, client = api }: { id: string; body: UpdateOrderPaymentRequest; client?: AxiosInstance }) {
  const response = await client.put(`admin/orders/${encodeURIComponent(id)}/payment`, body);
  return response.data;
}

export async function exportAdminOrdersApi({ body, client = api }: { body: ExportOrdersRequest; client?: AxiosInstance }): Promise<AxiosResponse<Blob>> {
  return client.post<Blob>('admin/orders/export', body, { responseType: 'blob' });
}
