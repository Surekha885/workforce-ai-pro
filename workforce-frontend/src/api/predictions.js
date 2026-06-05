import axios from "./axiosInstance";

// Create a new prediction
export const createPrediction = (data) => axios.post("/predictions/", data);

// Get department-level predictions
export const getDepartmentPredictions = (department) =>
  axios.get(`/predictions/department/${department}`);

// Get employee-level prediction
export const getEmployeePrediction = (employeeId) =>
  axios.get(`/predictions/employee/${employeeId}`);
