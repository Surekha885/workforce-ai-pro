import axiosInstance from "./axiosInstance";

export const getTests = () => axiosInstance.get("/testing");
export const createTest = (data) => axiosInstance.post("/testing", data);
