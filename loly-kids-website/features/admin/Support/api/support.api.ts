import type { AxiosInstance } from 'axios';
import api from '../../../../axios/apiClient';
import type {
  ChangeSupportPasswordRequest,
  CreateSupportAccountRequest,
  SupportAccountsResponse,
  SupportQuery,
  UpdateSupportAccountRequest,
} from '../support.types';

export const getSupportAccounts = async ({
  query,
  client = api,
  signal,
}: {
  query: SupportQuery;
  client?: AxiosInstance;
  signal?: AbortSignal;
}) => {
  const response = await client.get<SupportAccountsResponse>('admin/support', {
    params: { page: query.page, pageSize: query.pageSize },
    signal,
  });
  return response.data;
};

export const createSupportAccount = async (body: CreateSupportAccountRequest) => {
  const response = await api.post('admin/support', body);
  return response.data;
};

export const updateSupportAccount = async ({ id, body }: { id: string; body: UpdateSupportAccountRequest }) => {
  const response = await api.put(`admin/support/${encodeURIComponent(id)}`, body);
  return response.data;
};

export const deleteSupportAccount = async (id: string) => {
  await api.delete(`admin/support/${encodeURIComponent(id)}`);
};

export const changeSupportPassword = async ({ id, body }: { id: string; body: ChangeSupportPasswordRequest }) => {
  const response = await api.put(`admin/support/${encodeURIComponent(id)}/password`, body);
  return response.data;
};

export const reactivateSupportAccount = async (id: string) => {
  const response = await api.post(`admin/support/${encodeURIComponent(id)}/reactivate`);
  return response.data;
};
