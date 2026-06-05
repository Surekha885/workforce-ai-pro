import axiosInstance from "./axiosInstance";

export const loginUser = (data) => axiosInstance.post("/auth/login", data);
export const registerUser = (data) => axiosInstance.post("/auth/register", data);
export const forgotPassword = (data) => axiosInstance.post("/auth/forgot-password", data);
export const resetPassword = (data) => axiosInstance.post("/auth/reset-password", data);

export const getToken = () => localStorage.getItem("token");
export const setToken = (token) => localStorage.setItem("token", token);
export const removeToken = () => localStorage.removeItem("token");
export const isAuthenticated = () => !!getToken();
