export default {
  list: "/users",
  detail: (id) => `/users/${id}`,
  create: "/users",
  update: (id) => `/users/${id}`,
  remove: (id) => `/users/${id}`,
  me: "/auth/me"
};

