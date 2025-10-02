import apiClient from "./apiClient";
import type { AxiosRequestConfig } from "axios";

export const postApi = async <T>(
  url: string,
  data?: unknown,
  config?: AxiosRequestConfig
): Promise<T> => {
  const response = await apiClient.post<T>(url, data, config);
  return response.data;
};