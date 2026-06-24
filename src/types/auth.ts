import type { ApiSuccessResponse, UUID } from "@/types/api";
import type { SubscriptionPlan, VendorSummary, VendorSubscriptionSummary } from "@/types/vendor";

export type UserRole = "ADMIN" | "CUSTOMER" | "VENDOR" | string;
export type UserStatus = "ACTIVE" | "INACTIVE" | "PENDING" | string;

export type AuthUser = {
  email: string;
  full_name: string;
  id: UUID;
  role: UserRole;
  status: UserStatus;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponseData = {
  access_token: string;
  token_type: string;
  user: AuthUser;
};

export type LoginResponse = ApiSuccessResponse<LoginResponseData>;

export type AuthMeResponse = ApiSuccessResponse<{
  user: AuthUser;
}>;

export type CustomerRegisterRequest = {
  accept_terms: boolean;
  confirm_password: string;
  email: string;
  full_name: string;
  password: string;
  phone: string;
};

export type CustomerRegisterResponse = ApiSuccessResponse<LoginResponseData>;

export type VendorRegisterRequest = {
  accept_terms: boolean;
  business_category: string;
  business_name: string;
  city: string;
  confirm_password: string;
  email: string;
  optional_message?: string | null;
  password: string;
  responsible_name: string;
  selected_plan_code: string;
  whatsapp: string;
};

export type VendorRegisterResponse = ApiSuccessResponse<{
  access_token: string;
  subscription: VendorSubscriptionSummary;
  token_type: string;
  user: AuthUser;
  vendor: VendorSummary;
}>;

export type ForgotPasswordRequest = {
  email: string;
};

export type ForgotPasswordResponse = ApiSuccessResponse<{
  reset_token?: string | null;
}>;

export type ResetPasswordRequest = {
  confirm_password: string;
  new_password: string;
  token: string;
};

export type ChangePasswordRequest = {
  current_password: string;
  new_password: string;
  confirm_password: string;
};

export type MessageOnlyResponse = ApiSuccessResponse<Record<string, never>>;

export type LogoutResponse = ApiSuccessResponse<Record<string, never>>;

export type SubscriptionPlansResponse = ApiSuccessResponse<SubscriptionPlan[]>;
