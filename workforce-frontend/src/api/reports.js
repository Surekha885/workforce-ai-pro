import axiosInstance from "./axiosInstance";

export const getReports = () => axiosInstance.get("/reports");
export const getReportById = (id) => axiosInstance.get(`/reports/${id}`);
export const createReport = (data) => axiosInstance.post("/reports", data);
export const exportReport = (id, format = "pdf") =>
  axiosInstance.get(`/reports/${id}/export?format=${format}`);
