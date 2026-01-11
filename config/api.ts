import { getToken } from "@/utils/auth-storage";
import axios from "axios";

const API = axios.create({
  baseURL: "https://weldon-blousier-vance.ngrok-free.dev/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

API.interceptors.request.use(
  async (config) => {
    const token = await getToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
