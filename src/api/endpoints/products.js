export default {
  list: "/products",
  detail: (id) => `/products/${id}`,
  create: "/products",
  update: (id) => `/products/${id}`,
  remove: (id) => `/products/${id}`,
  reviews: (id) => `/products/${id}/reviews`,
  rating: (slug) => `/products/${slug}/rating`,
  shopNow: "/shop-now"
};

