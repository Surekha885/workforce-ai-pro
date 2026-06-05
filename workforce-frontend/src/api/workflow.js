import axiosInstance from "./axiosInstance";

export const getWorkflows = () => axiosInstance.get("/workflows");
export const createWorkflow = (data) => axiosInstance.post("/workflows", data);
export const updateWorkflow = (id, data) =>
  axiosInstance.put(`/workflows/${id}`, data);
export const deleteWorkflow = (id) => axiosInstance.delete(`/workflows/${id}`);
