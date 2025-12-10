export default {
  list: "/categories",
  detail: (id) => `/categories/${id}`,
  subcategories: (id) => `/categories/${id}/subcategories`,
  create: "/categories",
  update: (id) => `/categories/${id}`,
  remove: (id) => `/categories/${id}`
};

