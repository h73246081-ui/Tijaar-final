import axiosInstance, { handleApiError } from "../api/axiosInstance";
import endpoints from "../api/endpoints";

export const getVendors = (params) =>
  axiosInstance.get(endpoints.vendors.list, { params }).catch(handleApiError);

export const getVendor = (id) =>
  axiosInstance.get(endpoints.vendors.detail(id)).catch(handleApiError);

export const getVendorProducts = (id, params) =>
  axiosInstance.get(endpoints.vendors.products(id), { params }).catch(handleApiError);

export const getVendorReviews = (id, params) =>
  axiosInstance.get(endpoints.vendors.reviews(id), { params }).catch(handleApiError);

