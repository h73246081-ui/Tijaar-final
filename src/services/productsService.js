import axiosInstance, { handleApiError } from "../api/axiosInstance";
import endpoints from "../api/endpoints";

export const getProducts = (params) =>
  axiosInstance.get(endpoints.products.list, { params }).catch(handleApiError);

export const getProduct = (id) =>
  axiosInstance.get(endpoints.products.detail(id)).catch(handleApiError);

export const createProduct = (data) =>
  axiosInstance.post(endpoints.products.create, data).catch(handleApiError);

export const updateProduct = (id, data) =>
  axiosInstance.put(endpoints.products.update(id), data).catch(handleApiError);

export const deleteProduct = (id) =>
  axiosInstance.delete(endpoints.products.remove(id)).catch(handleApiError);

export const getProductReviews = (id, params) =>
  axiosInstance.get(endpoints.products.reviews(id), { params }).catch(handleApiError);

