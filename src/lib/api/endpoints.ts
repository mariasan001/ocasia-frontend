export const endpoints = {
  health: "/",
  auth: {
    login: "/auth/login",
    registerCustomer: "/auth/register/customer",
    registerVendor: "/auth/register/vendor",
    forgotPassword: "/auth/forgot-password",
    resetPassword: "/auth/reset-password",
    me: "/auth/me",
    logout: "/auth/logout",
    changePassword: "/auth/change-password",
  },
  subscriptionPlans: "/subscription-plans",
  public: {
    vendors: "/public/vendors",
    vendorBySlug: (businessSlug: string) => `/public/vendors/${businessSlug}`,
    vendorCatalog: (businessSlug: string) =>
      `/public/vendors/${businessSlug}/catalog`,
    productBySlug: (businessSlug: string, productSlug: string) =>
      `/public/vendors/${businessSlug}/products/${productSlug}`,
  },
  orders: {
    create: "/orders",
    track: "/orders/track",
  },
  vendor: {
    profile: "/vendor/profile",
    settings: "/vendor/settings",
    dashboard: "/vendor/dashboard",
    categories: "/vendor/categories",
    categoryById: (categoryId: string) => `/vendor/categories/${categoryId}`,
    products: "/vendor/products",
    productById: (productId: string) => `/vendor/products/${productId}`,
    extras: "/vendor/extras",
    extraById: (extraId: string) => `/vendor/extras/${extraId}`,
    orders: "/vendor/orders",
    orderById: (orderId: string) => `/vendor/orders/${orderId}`,
    orderStatus: (orderId: string) => `/vendor/orders/${orderId}/status`,
    todayOrders: "/vendor/orders/today",
    upcomingDeliveries: "/vendor/orders/upcoming-deliveries",
    delivery: "/vendor/delivery",
    businessHours: "/vendor/business-hours",
    media: "/vendor/media",
    notifications: "/vendor/notifications",
    notificationRead: (notificationId: string) =>
      `/vendor/notifications/${notificationId}/read`,
  },
} as const;
