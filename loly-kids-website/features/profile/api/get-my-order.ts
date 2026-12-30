// api/get-my-order.ts
import api from '../../../axios/apiClient';
import { OrderDetails } from '../profile.types';

export const getMyOrderApi = async (id: string, signal?: AbortSignal) =>
  (await api.get<OrderDetails>(`me/orders/${id}`, { signal })).data;