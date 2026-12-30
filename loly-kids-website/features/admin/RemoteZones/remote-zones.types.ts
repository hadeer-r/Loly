export interface RemoteZone {
  id: string;
  governorate: string;
  district: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface RemoteZoneRequest {
  governorate: string;
  district: string | null;
  isActive: boolean;
}
export type Governorate = {
  id: number;
  name_ar: string;
  name_en: string;
};

export type Area = {
  id: number;
  governorate_id: number;
  name_ar: string;
  name_en: string;
  aliases_ar?: string[];
  aliases_en?: string[];
};