import axios from "axios";

const api = axios.create({
  baseURL: "https://route-posts.routemisr.com",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function extractApiError(data, fallback = "Something went wrong") {
  if (!data) return fallback;
  if (typeof data.message === "string" && data.message) return data.message;
  if (Array.isArray(data.errors) && data.errors.length) {
    return data.errors.join(", ");
  }
  if (typeof data.errors === "string" && data.errors) return data.errors;
  if (typeof data.error === "string" && data.error) return data.error;
  return fallback;
}

export default api;
