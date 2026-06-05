import axios from "./axiosInstance";

// Create new analytics record
export const createAnalytics = (data) => axios.post("/analytics/", data);

// Get all analytics reports
export const getAllAnalytics = () => axios.get("/analytics/");

// Get department-wise analytics
export const getDepartmentAnalytics = (department) =>
  axios.get(`/analytics/department/${department}`);
