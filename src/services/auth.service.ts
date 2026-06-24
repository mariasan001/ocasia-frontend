import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type {
  AuthMeResponse,
  ChangePasswordRequest,
  CustomerRegisterRequest,
  CustomerRegisterResponse,
  ForgotPasswordRequest,
  ForgotPasswordResponse,
  LoginRequest,
  LoginResponse,
  LogoutResponse,
  MessageOnlyResponse,
  ResetPasswordRequest,
  SubscriptionPlansResponse,
  VendorRegisterRequest,
  VendorRegisterResponse,
} from "@/types/auth";

export const authService = {
  login(payload: LoginRequest) {
    return apiClient<LoginResponse, LoginRequest>(endpoints.auth.login, {
      body: payload,
      method: "POST",
    });
  },
  registerCustomer(payload: CustomerRegisterRequest) {
    return apiClient<CustomerRegisterResponse, CustomerRegisterRequest>(
      endpoints.auth.registerCustomer,
      {
        body: payload,
        method: "POST",
      },
    );
  },
  registerVendor(payload: VendorRegisterRequest) {
    return apiClient<VendorRegisterResponse, VendorRegisterRequest>(
      endpoints.auth.registerVendor,
      {
        body: payload,
        method: "POST",
      },
    );
  },
  forgotPassword(payload: ForgotPasswordRequest) {
    return apiClient<ForgotPasswordResponse, ForgotPasswordRequest>(
      endpoints.auth.forgotPassword,
      {
        body: payload,
        method: "POST",
      },
    );
  },
  resetPassword(payload: ResetPasswordRequest) {
    return apiClient<MessageOnlyResponse, ResetPasswordRequest>(
      endpoints.auth.resetPassword,
      {
        body: payload,
        method: "POST",
      },
    );
  },
  getMe(token: string) {
    return apiClient<AuthMeResponse>(endpoints.auth.me, {
      token,
    });
  },
  logout(token: string) {
    return apiClient<LogoutResponse>(endpoints.auth.logout, {
      method: "POST",
      token,
    });
  },
  changePassword(payload: ChangePasswordRequest, token: string) {
    return apiClient<MessageOnlyResponse, ChangePasswordRequest>(
      endpoints.auth.changePassword,
      {
        body: payload,
        method: "POST",
        token,
      },
    );
  },
  getSubscriptionPlans() {
    return apiClient<SubscriptionPlansResponse>(endpoints.subscriptionPlans);
  },
};
