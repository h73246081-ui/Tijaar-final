export default {
  list: "/vendors",
  detail: (id) => `/vendors/${id}`,
  products: (id) => `/vendors/${id}/products`,
  reviews: (id) => `/vendors/${id}/reviews`
};

