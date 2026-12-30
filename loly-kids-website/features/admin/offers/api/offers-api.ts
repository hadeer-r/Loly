import api from '../../../../axios/apiClient';
import type { OfferTypeCode } from '../../../offers/offers.types';
import type { AdminOffer, AdminOffersResponse, OfferMutationBody } from '../offers.types';

export interface GetAdminOffersParams {
  page?: number;
  pageSize?: number;
  type?: OfferTypeCode;
  isActive?: boolean;
  search?: string;
}

export async function getAdminOffersApi(
  params: GetAdminOffersParams = {},
  signal?: AbortSignal
): Promise<AdminOffersResponse> {
  const res = await api.get<AdminOffersResponse>('admin/offers', {
    params: {
      page: params.page ?? 1,
      pageSize: params.pageSize ?? 50,
      ...(params.type !== undefined ? { type: params.type } : {}),
      ...(params.isActive !== undefined ? { isActive: params.isActive } : {}),
      ...(params.search ? { search: params.search } : {}),
    },
    signal,
  });
  return res.data;
}

export async function getAdminOfferApi(
  id: string,
  signal?: AbortSignal
): Promise<AdminOffer> {
  return (await api.get<AdminOffer>(`admin/offers/${id}`, { signal })).data;
}

export const createOfferApi = (body: OfferMutationBody) =>
  api.post('admin/offers', body);

export const updateOfferApi = (id: string, body: OfferMutationBody) =>
  api.put(`admin/offers/${id}`, body);

export const deleteOfferApi = (id: string) =>
  api.delete(`admin/offers/${id}`);
