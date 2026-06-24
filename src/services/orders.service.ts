import { apiClient } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import type {
  CreateOrderResponse,
  OrderCreateRequest,
  OrderTrackingRequest,
  OrderTrackingResponse,
  VendorOrderResponse,
  VendorOrdersResponse,
} from "@/types/order";

export const ordersService = {
  createOrder(payload: OrderCreateRequest) {
    return apiClient<CreateOrderResponse, OrderCreateRequest>(
      endpoints.orders.create,
      {
        body: payload,
        method: "POST",
      },
    );
  },
  trackOrder(payload: OrderTrackingRequest) {
    return apiClient<OrderTrackingResponse, OrderTrackingRequest>(
      endpoints.orders.track,
      {
        body: payload,
        method: "POST",
      },
    );
  },
  getVendorOrders(token: string) {
    return apiClient<VendorOrdersResponse>(endpoints.vendor.orders, {
      token,
    });
  },
  getVendorOrder(orderId: string, token: string) {
    return apiClient<VendorOrderResponse>(endpoints.vendor.orderById(orderId), {
      token,
    });
  },
  getVendorTodayOrders(token: string) {
    return apiClient<VendorOrdersResponse>(endpoints.vendor.todayOrders, {
      token,
    });
  },
  getVendorUpcomingDeliveries(token: string) {
    return apiClient<VendorOrdersResponse>(endpoints.vendor.upcomingDeliveries, {
      token,
    });
  },
};
