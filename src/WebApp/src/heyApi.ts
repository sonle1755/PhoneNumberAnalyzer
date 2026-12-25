import axios from "axios"; // { AxiosError }
import type { CreateClientConfig } from "@/client/client.gen";
import { getAccessToken } from "@/shared/accessTokenStore";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

// apiClient.interceptors.request.use(async (config) => {
//   await new Promise((resolve) => setTimeout(resolve, 1500));
//   return config;
// });

export const createClientConfig: CreateClientConfig = (config) => ({
  ...config,
  axios: apiClient,
  auth: () => getAccessToken(),
});
