export default {
  list: "/vendors",
  detail: (id) => `/vendors/${id}`,
  products: (id) => `/vendors/${id}/products`,
  reviews: (id) => `/vendors/${id}/reviews`,
  // Vendor Profile (authenticated vendor)
  profile: {
    show: "/vendor/profile",
    update: "/vendor/profile"
  },
  // Vendor Products (authenticated vendor)
  vendorProducts: {
    list: "/vendor/products",
    create: "/vendor/store-products",
    detail: (id) => `/vendor/products/${id}`,
    update: (id) => `/vendor/products/${id}`,
    delete: (id) => `/vendor/products/${id}`
  }
};

