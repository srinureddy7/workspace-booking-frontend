import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE as string;

export const axiosClient = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
  timeout: 10_000,
});

// simple interceptor to unwrap errors
axiosClient.interceptors.response.use(
  (r) => r,
  (err) => {
    const message = err?.response?.data?.error ?? err.message;
    return Promise.reject(new Error(message));
  }
);
