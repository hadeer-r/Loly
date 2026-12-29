// api/get-my-orders.ts
import { AxiosInstance } from 'axios';
import api from '../../../axios/apiClient';
import { OrdersResponse } from '../profile.types';

export const getMyOrdersApi = async ({page,signal,client=api}:{page: number, signal?: AbortSignal, client?: AxiosInstance}) =>
  (await client.get<OrdersResponse>('me/orders', { params: { page, pageSize: 20 }, signal })).data;