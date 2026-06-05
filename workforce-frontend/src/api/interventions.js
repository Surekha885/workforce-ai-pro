import axios from "./axiosInstance";

// Create a new HR intervention
export const createIntervention = (data) => axios.post("/interventions/", data);

// Get all interventions
export const getAllInterventions = () => axios.get("/interventions/");

// Update follow-up for an intervention
export const updateFollowUp = (interventionId, data) =>
  axios.put(`/interventions/${interventionId}`, data);

// Get interventions for a specific employee
export const getEmployeeInterventions = (employeeId) =>
  axios.get(`/interventions/employee/${employeeId}`);
