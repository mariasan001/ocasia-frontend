import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type {
  PublicCatalogResponse,
  PublicProductDetailResponse,
  VendorProductCreateRequest,
  VendorProductResponse,
  VendorProductsResponse,
  VendorProductUpdateRequest,
} from "@/types/product";

export const productsService = {
  getPublicCatalog(businessSlug: string) {
    return apiClient<PublicCatalogResponse>(
      endpoints.public.vendorCatalog(businessSlug),
    );
  },
  getPublicProductDetail(businessSlug: string, productSlug: string) {
    return apiClient<PublicProductDetailResponse>(
      endpoints.public.productBySlug(businessSlug, productSlug),
    );
  },
  getVendorProducts(token: string) {
    return apiClient<VendorProductsResponse>(endpoints.vendor.products, {
      token,
    });
  },
  getVendorProduct(productId: string, token: string) {
    return apiClient<VendorProductResponse>(
      endpoints.vendor.productById(productId),
      {
        token,
      },
    );
  },
  createVendorProduct(payload: VendorProductCreateRequest, token: string) {
    return apiClient<VendorProductResponse, VendorProductCreateRequest>(
      endpoints.vendor.products,
      {
        body: payload,
        method: "POST",
        token,
      },
    );
  },
  updateVendorProduct(
    productId: string,
    payload: VendorProductUpdateRequest,
    token: string,
  ) {
    return apiClient<VendorProductResponse, VendorProductUpdateRequest>(
      endpoints.vendor.productById(productId),
      {
        body: payload,
        method: "PUT",
        token,
      },
    );
  },
  archiveVendorProduct(productId: string, token: string) {
    return apiClient<VendorProductResponse>(endpoints.vendor.productById(productId), {
      method: "DELETE",
      token,
    });
  },
};
