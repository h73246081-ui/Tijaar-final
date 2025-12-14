import axiosInstance, { handleApiError } from "../api/axiosInstance";
import endpoints from "../api/endpoints";

export const getTopHeaderSettings = () =>
  axiosInstance.get(endpoints.websettings.topHeader).catch(handleApiError);

export const getFooterSettings = () =>
  axiosInstance.get(endpoints.websettings.footer).catch(handleApiError);

export const getAboutUsData = () =>
  axiosInstance.get(endpoints.websettings.aboutUs).catch(handleApiError);

