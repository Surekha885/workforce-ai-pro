import axios from "./axiosInstance";

// Log employee activity
export const logActivity = (data) => axios.post("/monitoring/", data);

// Get activity logs for an employee
export const getActivityLogs = (employeeId) =>
  axios.get(`/monitoring/logs/${employeeId}`);

// Check workforce instability for an employee
export const checkInstability = (employeeId) =>
  axios.get(`/monitoring/instability/${employeeId}`);
