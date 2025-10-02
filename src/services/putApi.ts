  import apiClient from "./apiClient";
  import type { AxiosRequestConfig } from "axios";

  export const putApi = async <T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig
  ): Promise<T> => {
    const response = await apiClient.put<T>(url, data, config);
    return response.data;
  };