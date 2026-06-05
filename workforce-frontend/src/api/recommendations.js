import axiosInstance from "./axiosInstance";

export const getRecommendations = () => axiosInstance.get("/recommendations");
export const createRecommendation = (data) =>
  axiosInstance.post("/recommendations", data);
