import axiosInstance from "./axiosInstance";

const API = axiosInstance;

export const getPayroll = (id) => API.get(`/payroll/${id}`);
export const getSalaryBreakdown = (id) => API.get(`/payroll/${id}/breakdown`);
export const generatePayroll = (data) => API.post("/payroll/generate", data);
export const addBonus = (data) => API.post("/payroll/bonus", data);
