import api from '../../../axios/apiClient';

export interface GovernorateOption {
  id: string;
  nameAr: string;
  nameEn: string;
}

export interface DistrictOption {
  id: string;
  nameAr: string;
  nameEn: string;
  shippingStatus: string;
  shippingFee: number;
}

export async function getGovernoratesApi(signal?: AbortSignal): Promise<GovernorateOption[]> {
  const response = await api.get<GovernorateOption[]>('governorates', { signal });
  return response.data;
}

export async function getDistrictsByGovernorateApi(
  governorateId: string,
  signal?: AbortSignal,
): Promise<DistrictOption[]> {
  const response = await api.get<DistrictOption[]>(
    `governorates/${encodeURIComponent(governorateId)}/districts`,
    { signal },
  );
  return response.data;
}
