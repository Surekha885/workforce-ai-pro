import axiosInstance from "./axiosInstance";

export const getUiuxSettings = () => axiosInstance.get("/uiux");
export const updateUiuxSettings = (data) =>
  axiosInstance.post("/uiux", data);
