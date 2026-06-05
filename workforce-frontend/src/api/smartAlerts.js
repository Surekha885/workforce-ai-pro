import axios from "./axiosInstance";

// Create AI alert
export const createAiAlert = (data) => axios.post("/smart-alerts/ai", data);

// Create risk alert
export const createRiskAlert = (data) => axios.post("/smart-alerts/risk", data);

// Create workforce alert
export const createWorkforceAlert = (data) =>
  axios.post("/smart-alerts/workforce", data);

// List all alerts
export const listAlerts = () => axios.get("/smart-alerts/");
