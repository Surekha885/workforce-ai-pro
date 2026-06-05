import axios from "./axiosInstance";

// Upload a new dataset
export const uploadDataset = (formData) => axios.post("/datasets/", formData);

// List all datasets
export const listDatasets = () => axios.get("/datasets/");

// Validate dataset by ID
export const validateDataset = (datasetId) =>
  axios.post(`/datasets/${datasetId}/validate`);

// Get failed records for a dataset
export const getFailedRecords = (datasetId) =>
  axios.get(`/datasets/${datasetId}/failed-records`);

// Get dataset versions
export const getDatasetVersions = (datasetId) =>
  axios.get(`/datasets/${datasetId}/versions`);
