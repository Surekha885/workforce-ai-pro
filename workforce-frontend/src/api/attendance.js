import axiosInstance from "./axiosInstance";

const API = axiosInstance;

// 🕒 Attendance APIs
export const checkIn = (params) => API.post("/attendance/check-in", null, { params });
export const checkOut = (attendanceId) => API.post(`/attendance/check-out/${attendanceId}`);
export const getDailyAttendance = (date) => API.get(`/attendance/daily/${date}`);
export const getMonthlyAttendance = (employeeId) => API.get(`/attendance/monthly/${employeeId}`);
export const getAttendanceReport = (employeeId) => API.get(`/attendance/report/${employeeId}`);
