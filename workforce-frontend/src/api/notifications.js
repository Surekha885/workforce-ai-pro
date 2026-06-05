import axiosInstance from "./axiosInstance";

const API = axiosInstance;

export const getNotifications = () => API.get("/notifications");
export const getNotificationHistory = () => API.get("/notifications/history");
export const markAsRead = (id) => API.post(`/notifications/${id}/read`);
