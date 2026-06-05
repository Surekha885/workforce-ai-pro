import axiosInstance from "./axiosInstance";

export const getIntegrationLogs = () => axiosInstance.get("/integration");
export const createIntegrationLog = (data) =>
  axiosInstance.post("/integration", data);
