import axiosInstance, { handleApiError } from "../api/axiosInstance";
import endpoints from "../api/endpoints";

export const getProducts = (params) =>
  axiosInstance.get(endpoints.products.list, { params }).catch(handleApiError);

export const getProduct = (idOrSlug) =>
  axiosInstance.get(endpoints.products.detail(idOrSlug)).catch(handleApiError);

export const createProduct = (data) =>
  axiosInstance.post(endpoints.products.create, data).catch(handleApiError);

export const updateProduct = (id, data) =>
  axiosInstance.put(endpoints.products.update(id), data).catch(handleApiError);

export const deleteProduct = (id) =>
  axiosInstance.delete(endpoints.products.remove(id)).catch(handleApiError);

export const getProductReviews = (id, params) =>
  axiosInstance.get(endpoints.products.reviews(id), { params }).catch(handleApiError);

export const getShopNowProducts = (params) =>
  axiosInstance.get(endpoints.products.shopNow, { params }).catch(handleApiError);

export const submitProductRating = (slug, data) =>
  axiosInstance.post(endpoints.products.rating(slug), data).catch(handleApiError);

