import axiosInstance from "./axiosInstance";

const API = axiosInstance;

export const sendMessage = (data) => API.post("/chat/send", data);
export const getChatHistory = (conversationId) => API.get(`/chat/${conversationId}/history`);
export const getCommunicationLogs = () => API.get("/chat/logs");
