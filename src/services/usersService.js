import axiosInstance, { handleApiError } from "../api/axiosInstance";
import endpoints from "../api/endpoints";

export const getUsers = (params) =>
  axiosInstance.get(endpoints.users.list, { params }).catch(handleApiError);

export const getUser = (id) =>
  axiosInstance.get(endpoints.users.detail(id)).catch(handleApiError);

export const createUser = (data) =>
  axiosInstance.post(endpoints.users.create, data).catch(handleApiError);

export const updateUser = (id, data) =>
  axiosInstance.put(endpoints.users.update(id), data).catch(handleApiError);

export const deleteUser = (id) =>
  axiosInstance.delete(endpoints.users.remove(id)).catch(handleApiError);

export const getCurrentUser = () =>
  axiosInstance.get(endpoints.users.me).catch(handleApiError);

