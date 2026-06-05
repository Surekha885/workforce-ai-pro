import axiosInstance from "./axiosInstance";

export const getAuditLogs = () => axiosInstance.get("/audits");
export const createAuditLog = (data) => axiosInstance.post("/audits", data);
export const getAuditLogById = (id) => axiosInstance.get(`/audits/${id}`);
