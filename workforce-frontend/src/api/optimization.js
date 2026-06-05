import axiosInstance from "./axiosInstance";

export const getOptimizationLogs = () => axiosInstance.get("/optimization");
export const createOptimizationLog = (data) =>
  axiosInstance.post("/optimization", data);
