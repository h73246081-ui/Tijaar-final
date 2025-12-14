import axiosInstance, { handleApiError } from "../api/axiosInstance";
import endpoints from "../api/endpoints";

export const getCategories = (params) =>
  axiosInstance.get(endpoints.categories.list, { params }).catch(handleApiError);

export const getHeaderCategories = () =>
  axiosInstance.get(endpoints.categories.headerList).catch(handleApiError);

export const getCategory = (id) =>
  axiosInstance.get(endpoints.categories.detail(id)).catch(handleApiError);

export const getSubcategories = (idOrSlug) =>
  axiosInstance.get(endpoints.categories.subcategories(idOrSlug)).catch(handleApiError);

export const createCategory = (data) =>
  axiosInstance.post(endpoints.categories.create, data).catch(handleApiError);

export const updateCategory = (id, data) =>
  axiosInstance.put(endpoints.categories.update(id), data).catch(handleApiError);

export const deleteCategory = (id) =>
  axiosInstance.delete(endpoints.categories.remove(id)).catch(handleApiError);

