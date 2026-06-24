import type { ApiSuccessResponse, UUID } from "@/types/api";

export type PublicProductImage = {
  alt_text: string | null;
  id: UUID;
  is_primary: boolean;
  sort_order: number;
  url: string;
};

export type PublicProductTag = {
  id: UUID;
  label: string | null;
  tag_type: string;
};

export type PublicProductSummary = {
  base_price: number;
  category_id: UUID | null;
  created_at: string;
  currency: string;
  id: UUID;
  images: PublicProductImage[];
  is_customizable: boolean;
  is_featured: boolean;
  name: string;
  preparation_time_minutes: number | null;
  short_description: string | null;
  slug: string;
  sort_order: number;
  tags: PublicProductTag[];
  updated_at: string;
};

export type PublicCategorySummary = {
  description: string | null;
  icon_name: string | null;
  id: UUID;
  image_url: string | null;
  is_featured: boolean;
  name: string;
  products_count: number;
  slug: string;
  sort_order: number;
};

export type PublicCatalogCategory = {
  description: string | null;
  icon_name: string | null;
  id: UUID;
  image_url: string | null;
  is_featured: boolean;
  name: string;
  products: PublicProductSummary[];
  slug: string;
  sort_order: number;
};

export type PublicExtra = {
  created_at: string;
  currency: string;
  description: string | null;
  extra_type: string;
  id: UUID;
  images: PublicProductImage[];
  is_required: boolean;
  is_top_seller: boolean;
  name: string;
  price: number;
  slug: string;
  sort_order: number;
  stock_quantity: number | null;
  updated_at: string;
};

export type PublicProductDetail = {
  base_price: number;
  category_id: UUID | null;
  category_name: string | null;
  category_slug: string | null;
  created_at: string;
  currency: string;
  description: string | null;
  id: UUID;
  images: PublicProductImage[];
  is_customizable: boolean;
  is_featured: boolean;
  name: string;
  preparation_time_minutes: number | null;
  short_description: string | null;
  slug: string;
  sort_order: number;
  stock_quantity: number;
  tags: PublicProductTag[];
  updated_at: string;
};

export type PublicCatalogResponse = ApiSuccessResponse<{
  catalog: {
    categories: PublicCatalogCategory[];
  };
}>;

export type PublicProductDetailResponse = ApiSuccessResponse<{
  extras: PublicExtra[];
  product: PublicProductDetail;
  vendor: {
    business_name: string;
    business_slug: string;
    id: UUID;
  };
}>;

export type ProductImageCreateUpdateItem = {
  alt_text?: string | null;
  is_active: boolean;
  is_primary: boolean;
  sort_order: number;
  url: string;
};

export type ProductTagCreateUpdateItem = {
  is_active: boolean;
  label?: string | null;
  tag_type: string;
};

export type VendorProduct = {
  base_price: number;
  category: {
    id: UUID;
    name: string;
    slug: string;
  } | null;
  created_at: string;
  currency: string;
  description: string | null;
  id: UUID;
  images: PublicProductImage[];
  is_customizable: boolean;
  is_featured: boolean;
  name: string;
  preparation_time_minutes: number | null;
  short_description: string | null;
  sku: string | null;
  slug: string;
  sort_order: number;
  status: "ACTIVE" | "ARCHIVED" | "OUT_OF_STOCK" | "PAUSED" | string;
  stock_quantity: number;
  tags: PublicProductTag[];
  updated_at: string;
};

export type VendorProductsResponse = ApiSuccessResponse<{
  products: VendorProduct[];
}>;

export type VendorProductResponse = ApiSuccessResponse<{
  product: VendorProduct;
}>;

export type VendorProductCreateRequest = {
  base_price: number;
  category_id?: UUID | null;
  currency?: string;
  description?: string | null;
  images?: ProductImageCreateUpdateItem[] | null;
  is_customizable?: boolean;
  is_featured?: boolean;
  name: string;
  preparation_time_minutes?: number | null;
  short_description?: string | null;
  sku?: string | null;
  sort_order?: number;
  status?: string;
  stock_quantity: number;
  tags?: ProductTagCreateUpdateItem[] | null;
};

export type VendorProductUpdateRequest = VendorProductCreateRequest;
