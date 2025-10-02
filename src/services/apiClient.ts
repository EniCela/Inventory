import axios, { type AxiosInstance, type AxiosRequestConfig } from "axios";

const apiClient: AxiosInstance = axios.create({
  baseURL: "http://localhost:5000", 
  headers: {
    "Content-Type": "application/json",
  },
});

export default apiClient;
