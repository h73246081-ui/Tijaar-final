import axiosInstance, { handleApiError } from "../api/axiosInstance";
import endpoints from "../api/endpoints";

export const getOrders = (params) =>
  axiosInstance.get(endpoints.orders.list, { params }).catch(handleApiError);

export const getOrder = (id) =>
  axiosInstance.get(endpoints.orders.detail(id)).catch(handleApiError);

export const createOrder = (data) =>
  axiosInstance.post(endpoints.orders.create, data).catch(handleApiError);

export const updateOrder = (id, data) =>
  axiosInstance.put(endpoints.orders.update(id), data).catch(handleApiError);

export const deleteOrder = (id) =>
  axiosInstance.delete(endpoints.orders.remove(id)).catch(handleApiError);

export const checkout = (data) =>
  axiosInstance.post(endpoints.orders.checkout, data).catch(handleApiError);

