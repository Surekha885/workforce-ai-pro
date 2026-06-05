import axios from "./axiosInstance";

// Log a new risk entry
export const logRisk = (data) => axios.post("/risk-monitor/", data);

// Get monitoring logs for an employee
export const getMonitoringLogs = (employeeId) =>
  axios.get(`/risk-monitor/logs/${employeeId}`);

// Get high-risk employees
export const getHighRiskEmployees = () => axios.get("/risk-monitor/high-risk");
