import axiosInstance from "./axiosInstance";

export const getPerformanceReviews = () => axiosInstance.get("/performance");
export const createPerformanceReview = (data) =>
  axiosInstance.post("/performance", data);
export const getPerformanceById = (id) =>
  axiosInstance.get(`/performance/${id}`);
