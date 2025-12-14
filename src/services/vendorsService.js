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

// Vendor Profile (authenticated vendor)
export const getVendorProfile = () =>
  axiosInstance.get(endpoints.vendors.profile.show).catch(handleApiError);

export const updateVendorProfile = (data) =>
  axiosInstance.put(endpoints.vendors.profile.update, data).catch(handleApiError);

// Vendor Products (authenticated vendor)
export const getMyVendorProducts = (params) =>
  axiosInstance.get(endpoints.vendors.vendorProducts.list, { params }).catch(handleApiError);

export const createVendorProduct = (data) =>
  axiosInstance.post(endpoints.vendors.vendorProducts.create, data).catch(handleApiError);

export const getVendorProduct = (id) =>
  axiosInstance.get(endpoints.vendors.vendorProducts.detail(id)).catch(handleApiError);

export const updateVendorProduct = (id, data) =>
  axiosInstance.put(endpoints.vendors.vendorProducts.update(id), data).catch(handleApiError);

export const deleteVendorProduct = (id) =>
  axiosInstance.delete(endpoints.vendors.vendorProducts.delete(id)).catch(handleApiError);

