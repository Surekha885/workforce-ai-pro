import axiosInstance from "./axiosInstance";

const API = axiosInstance;

export const applyLeave = (data) => API.post("/leaves/apply", data);
export const getLeaveReport = () => API.get("/leaves/report");
export const getLeaveBalance = () => API.get("/leaves/balance");
export const getLeavePolicies = () => API.get("/leaves/policies");
