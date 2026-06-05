import API from "./axiosInstance";

export const getEmployeeStats = () => API.get("/dashboard/employee-stats");
export const getDepartmentAnalytics = () => API.get("/dashboard/department-analytics");
export const getPayrollOverview = () => API.get("/dashboard/payroll-overview");
export const getAttendanceSummary = () => API.get("/dashboard/attendance-summary");
