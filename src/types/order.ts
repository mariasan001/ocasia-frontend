import type { ApiSuccessResponse, UUID } from "@/types/api";

export type FulfillmentType = "LOCAL_DELIVERY" | "PICKUP";
export type OrderSource = "ADMIN_MANUAL" | "PUBLIC_CATALOG" | "VENDOR_MANUAL";
export type OrderStatus =
  | "NEW"
  | "CONFIRMED"
  | "PREPARING"
  | "READY"
  | "IN_TRANSIT"
  | "DELIVERED"
  | "CANCELLED";

export type PaymentStatus =
  | "PENDING"
  | "PAID"
  | "PARTIALLY_PAID"
  | "REFUNDED"
  | "CANCELLED";

export type OrderItemExtraCreateRequest = {
  extra_id: UUID;
  quantity: number;
};

export type OrderItemCreateRequest = {
  custom_message?: string | null;
  customization_notes?: string | null;
  extras?: OrderItemExtraCreateRequest[] | null;
  product_id: UUID;
  quantity: number;
};

export type OrderDeliveryDetailsCreateRequest = {
  address_line: string;
  city: string;
  delivery_contact_name: string;
  delivery_contact_phone: string;
  delivery_instructions?: string | null;
  delivery_zone_id: UUID;
  neighborhood: string;
  postal_code: string;
  reference_notes?: string | null;
  state: string;
};

export type OrderCardMessageCreateRequest = {
  from_name?: string | null;
  include_sender_name: boolean;
  message: string;
  to_name?: string | null;
};

export type OrderCreateRequest = {
  card_message?: OrderCardMessageCreateRequest | null;
  customer_email?: string | null;
  customer_name: string;
  customer_notes?: string | null;
  customer_phone: string;
  customer_user_id?: UUID | null;
  delivery_details?: OrderDeliveryDetailsCreateRequest | null;
  fulfillment_type: FulfillmentType;
  items: OrderItemCreateRequest[];
  recipient_name?: string | null;
  recipient_phone?: string | null;
  requested_delivery_date?: string | null;
  requested_delivery_time_end?: string | null;
  requested_delivery_time_start?: string | null;
  source?: OrderSource;
  vendor_profile_id: UUID;
};

export type OrderItemSummary = {
  line_total: number;
  product_name: string;
  quantity: number;
};

export type OrderSummary = {
  created_at: string;
  currency: string;
  customer_name: string;
  customer_phone: string;
  fulfillment_type: FulfillmentType;
  id: UUID;
  order_number: string;
  recipient_name: string | null;
  requested_delivery_date: string | null;
  requested_delivery_time_end: string | null;
  requested_delivery_time_start: string | null;
  status: OrderStatus;
  total_amount: number;
};

export type OrderDetail = {
  cancellation_reason: string | null;
  cancelled_at: string | null;
  confirmed_at: string | null;
  created_at: string;
  currency: string;
  customer_email: string | null;
  customer_name: string;
  customer_notes: string | null;
  customer_phone: string;
  customer_user_id: UUID | null;
  delivered_at: string | null;
  delivery_fee: number;
  discount_amount: number;
  extras_amount: number;
  fulfillment_type: FulfillmentType;
  id: UUID;
  items: Array<Record<string, unknown>>;
  order_number: string;
  payment_status: PaymentStatus;
  recipient_name: string | null;
  recipient_phone: string | null;
  requested_delivery_date: string | null;
  requested_delivery_time_end: string | null;
  requested_delivery_time_start: string | null;
  source: OrderSource;
  status: OrderStatus;
  status_history: Array<Record<string, unknown>>;
  subtotal_amount: number;
  total_amount: number;
  updated_at: string;
  vendor_internal_notes: string | null;
  vendor_profile_id: UUID;
};

export type CreateOrderResponse = ApiSuccessResponse<{
  order: OrderDetail;
}>;

export type OrderTrackingRequest = {
  customer_phone: string;
  order_number: string;
};

export type OrderTrackingResponse = ApiSuccessResponse<{
  delivery: Record<string, unknown>;
  items: Array<Record<string, unknown>>;
  order: Record<string, unknown>;
  status_history: Array<Record<string, unknown>>;
  vendor: Record<string, unknown>;
  whatsapp: Record<string, unknown>;
}>;

export type VendorOrdersResponse = ApiSuccessResponse<{
  orders: OrderSummary[];
}>;

export type VendorOrderResponse = ApiSuccessResponse<{
  order: OrderDetail;
}>;
