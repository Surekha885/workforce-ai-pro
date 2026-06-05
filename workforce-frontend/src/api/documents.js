import axiosInstance from "./axiosInstance";

const API = axiosInstance;

export const listDocuments = () => API.get("/documents");
export const uploadDocument = (formData) => API.post("/documents/upload", formData);
export const deleteDocument = (id) => API.delete(`/documents/${id}`);
