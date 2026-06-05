import axiosInstance from "./axiosInstance";

export const getStabilityData = () => axiosInstance.get("/stability");
export const createStabilityEntry = (data) =>
  axiosInstance.post("/stability", data);
