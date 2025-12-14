import axios from "axios";
import { snackbarBus } from "../context/SnackbarContext";
import { authBus } from "../context/AuthProvider";

const baseURL = "http://192.168.1.15:8000/api/";
export const imageURL = "http://192.168.1.15:8000/storage/";

export const axiosInstance = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    Accept: "application/json",
    "X-Requested-With": "XMLHttpRequest"
  }
});

const buildError = (error) => {
  if (!error?.response) {
    return { message: "Network error. Please try again.", status: null };
  }

  const { status, data } = error.response;
  const validationErrors = data?.errors;
  const message =
    data?.message ||
    (typeof data === "string" ? data : null) ||
    "Unexpected error occurred.";

  return { message, status, validationErrors, raw: data };
};

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalized = buildError(error);
    const requestUrl = error?.config?.url || "";

    // Skip error display for logout endpoint (401 is expected after logout)
    const isLogoutCall = requestUrl.includes("/auth/logout") || requestUrl.includes("/logout");

    // Handle validation errors (Laravel error bag format) - check regardless of status code
    if (normalized.validationErrors && Object.keys(normalized.validationErrors).length > 0) {
      snackbarBus.showValidationErrors(normalized.validationErrors);
    } else if (normalized.message && !isLogoutCall) {
      // Show general error message if no validation errors and not logout call
      snackbarBus.showError(normalized.message);
    }

    // Don't trigger unauthorized handler for logout (401 is expected)
    if (normalized.status === 401 && !isLogoutCall) {
      authBus.handleUnauthorized();
    }

    return Promise.reject(normalized);
  }
);

export const handleApiError = (error) => {
  // Errors are normalized by interceptor; rethrow for consumers
  throw error;
};

export default axiosInstance;

