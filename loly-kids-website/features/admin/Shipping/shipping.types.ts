export interface ShippingRate {
  id: string;
  districtId: string;
  fee: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ShippingDistrict {
  id: string;
  governorateId: string;
  nameAr: string;
  nameEn: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  shippingRate: ShippingRate | null;
}

export interface ShippingGovernorate {
  id: string;
  nameAr: string;
  nameEn: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  districts: ShippingDistrict[];
}

export interface CreateDistrictInput {
  nameAr: string;
  nameEn: string;
  shippingFee: number;
}

export interface CreateGovernorateRequest {
  nameAr: string;
  nameEn: string;
  districts: CreateDistrictInput[];
  isActive: boolean;
}

export interface AddDistrictsRequest {
  districts: CreateDistrictInput[];
}

export interface UpdateDistrictRateInput {
  districtId: string;
  fee: number;
  isActive: boolean;
}

export interface UpdateGovernorateRatesRequest {
  districts: UpdateDistrictRateInput[];
}

export interface UpdateShippingStatusRequest {
  isActive: boolean;
}
