import apiClient from "./apiClient";
import type { AxiosRequestConfig } from "axios";

export const getApi = async <T>(url: string, config?: AxiosRequestConfig): Promise<T> => {
  const response = await apiClient.get<T>(url, config);
  return response.data;
};