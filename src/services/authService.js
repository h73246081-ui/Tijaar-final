import axiosInstance, { handleApiError } from "../api/axiosInstance";
import endpoints from "../api/endpoints";

export const login = (credentials) =>
  axiosInstance.post(endpoints.auth.login, credentials).catch(handleApiError);

export const logout = (token) =>
  axiosInstance.post(endpoints.auth.logout, {}, {
    headers: token ? {
      Authorization: `Bearer ${token}`
    } : {}
  }).catch(handleApiError);

export const register = (payload) =>
  axiosInstance.post(endpoints.auth.register, payload).catch(handleApiError);

export const me = () => axiosInstance.get(endpoints.auth.me).catch(handleApiError);

