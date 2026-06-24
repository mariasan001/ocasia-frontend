import type { ApiSuccessResponse, UUID } from "@/types/api";
import type { PublicCategorySummary, PublicProductSummary } from "@/types/product";

export type SubscriptionPlan = {
  code: string;
  commission_percentage: number;
  created_at: string;
  currency: string;
  description: string | null;
  id: number;
  is_active: boolean;
  name: string;
  price: number;
  updated_at: string;
};

export type VendorSummary = {
  business_category: string | null;
  business_name: string;
  business_slug: string;
  id: UUID;
};

export type VendorSubscriptionSummary = {
  plan_code: string;
  plan_name: string;
  status: string;
};

export type PublicVendorSummary = {
  business_category: string | null;
  business_description: string | null;
  business_name: string;
  business_slug: string;
  city: string | null;
  cover_url: string | null;
  delivery_today_available: boolean;
  has_local_delivery: boolean;
  id: UUID;
  is_accepting_orders: boolean;
  logo_url: string | null;
  minimum_order_amount: number;
  public_catalog_enabled: boolean;
  state: string | null;
  whatsapp: string | null;
};

export type PublicVendorMedia = {
  alt_text: string | null;
  id: UUID;
  is_primary: boolean;
  media_type: string;
  sort_order: number;
  url: string;
};

export type PublicVendorBusinessHour = {
  closes_at: string | null;
  day_of_week: number;
  is_closed: boolean;
  opens_at: string | null;
};

export type PublicVendorDeliveryMethod = {
  code: string;
  description: string | null;
  is_active: boolean;
  label: string;
};

export type PublicVendorDeliveryZone = {
  city: string | null;
  delivery_fee: number;
  estimated_minutes_max: number | null;
  estimated_minutes_min: number | null;
  id: UUID;
  is_active: boolean;
  neighborhood: string;
};

export type PublicVendorProfile = {
  auto_accept_orders: boolean;
  business_category: string | null;
  business_description: string | null;
  business_hours: PublicVendorBusinessHour[];
  business_name: string;
  business_slug: string;
  categories: PublicCategorySummary[];
  city: string | null;
  country: string | null;
  customer_notes: string | null;
  delivery_methods: PublicVendorDeliveryMethod[];
  delivery_today_available: boolean;
  delivery_zones: PublicVendorDeliveryZone[];
  has_local_delivery: boolean;
  id: UUID;
  instagram_url: string | null;
  is_accepting_orders: boolean;
  is_temporarily_closed: boolean;
  media: PublicVendorMedia[];
  minimum_order_amount: number;
  preparation_time_minutes: number;
  products: PublicProductSummary[];
  public_catalog_enabled: boolean;
  state: string | null;
  whatsapp: string | null;
};

export type PublicVendorsResponse = ApiSuccessResponse<{
  vendors: PublicVendorSummary[];
}>;

export type PublicVendorProfileResponse = ApiSuccessResponse<{
  vendor: PublicVendorProfile;
}>;

export type VendorProfile = {
  business_category: string | null;
  business_description: string | null;
  business_name: string;
  business_slug: string;
  city: string | null;
  country: string;
  created_at: string;
  id: UUID;
  instagram_url: string | null;
  is_profile_complete: boolean;
  state: string | null;
  updated_at: string;
  user_id: UUID;
  whatsapp: string | null;
};

export type VendorProfileResponse = ApiSuccessResponse<{
  vendor: VendorProfile;
}>;

export type VendorProfileUpdateRequest = {
  business_category?: string | null;
  business_description?: string | null;
  business_name: string;
  city?: string | null;
  country: string;
  instagram_url?: string | null;
  state?: string | null;
  whatsapp?: string | null;
};

export type VendorSettings = {
  auto_accept_orders: boolean;
  customer_notes: string | null;
  is_accepting_orders: boolean;
  is_temporarily_closed: boolean;
  minimum_order_amount: number;
  preparation_time_minutes: number;
  public_catalog_enabled: boolean;
};

export type VendorSettingsResponse = ApiSuccessResponse<{
  profile: VendorSummary;
  settings: VendorSettings;
}>;

export type VendorSettingsUpdateRequest = VendorSettings;
