import axios from "./axiosInstance";

// Monthly workforce forecast
export const getMonthlyForecast = (department, data) =>
  axios.post(`/forecasting/monthly?department=${department}`, { data });

// Yearly workforce forecast
export const getYearlyForecast = (department, data) =>
  axios.post(`/forecasting/yearly?department=${department}`, { data });

// Get department-level forecasts
export const getDepartmentForecasts = (department) =>
  axios.get(`/forecasting/${department}`);
