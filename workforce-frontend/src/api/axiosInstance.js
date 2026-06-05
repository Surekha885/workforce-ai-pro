import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:8000/api", // adjust if your backend runs elsewhere
  headers: {
    "Content-Type": "application/json",
  },
});

// Optional: attach token if using auth
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;
