import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type {
  PublicVendorProfileResponse,
  PublicVendorsResponse,
  VendorProfileResponse,
  VendorProfileUpdateRequest,
  VendorSettingsResponse,
  VendorSettingsUpdateRequest,
} from "@/types/vendor";

type PublicVendorQuery = {
  category?: string;
  city?: string;
  delivery_today?: boolean;
  limit?: number;
  offset?: number;
  search?: string;
};

export const vendorsService = {
  getPublicVendors(query: PublicVendorQuery = {}) {
    return apiClient<PublicVendorsResponse>(endpoints.public.vendors, {
      query,
    });
  },
  getPublicVendorProfile(businessSlug: string) {
    return apiClient<PublicVendorProfileResponse>(
      endpoints.public.vendorBySlug(businessSlug),
    );
  },
  getVendorProfile(token: string) {
    return apiClient<VendorProfileResponse>(endpoints.vendor.profile, {
      token,
    });
  },
  updateVendorProfile(payload: VendorProfileUpdateRequest, token: string) {
    return apiClient<VendorProfileResponse, VendorProfileUpdateRequest>(
      endpoints.vendor.profile,
      {
        body: payload,
        method: "PUT",
        token,
      },
    );
  },
  getVendorSettings(token: string) {
    return apiClient<VendorSettingsResponse>(endpoints.vendor.settings, {
      token,
    });
  },
  updateVendorSettings(payload: VendorSettingsUpdateRequest, token: string) {
    return apiClient<VendorSettingsResponse, VendorSettingsUpdateRequest>(
      endpoints.vendor.settings,
      {
        body: payload,
        method: "PUT",
        token,
      },
    );
  },
};
