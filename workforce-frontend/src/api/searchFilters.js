import axiosInstance from "./axiosInstance";

export const getSearchFilters = () => axiosInstance.get("/search-filters");
export const applySearchFilters = (filters) =>
  axiosInstance.post("/search-filters", filters);
