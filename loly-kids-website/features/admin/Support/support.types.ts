export interface SupportAccount {
  id: string;
  fullName: string;
  phone: string;
  isActive: boolean;
}

export interface SupportAccountsResponse {
  items: SupportAccount[];
  page: number;
  pageSize: number;
  totalCount: number;
}

export interface SupportQuery {
  page: number;
  pageSize: number;
}

export interface CreateSupportAccountRequest {
  fullName: string;
  phone: string;
  password: string;
}

export interface UpdateSupportAccountRequest {
  supportId: string;
  fullName: string;
}

export interface ChangeSupportPasswordRequest {
  supportId: string;
  newPassword: string;
}
