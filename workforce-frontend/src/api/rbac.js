import axiosInstance from "./axiosInstance";

export const getRoles = () => axiosInstance.get("/roles");
export const createRole = (data) => axiosInstance.post("/roles", data);
export const getRoleById = (id) => axiosInstance.get(`/roles/${id}`);
export const deleteRole = (id) => axiosInstance.delete(`/roles/${id}`);
