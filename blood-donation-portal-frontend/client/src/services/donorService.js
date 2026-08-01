import api from "../utils/api.js";

export const getAllDonors = async (params = {}) => {
  const response = await api.get("/donors", { params });
  return response.data;
};

export const getDonorById = async (id) => {
  const response = await api.get(`/donors/${id}`);
  return response.data;
};

export const createDonor = async (payload) => {
  const response = await api.post("/donors", payload);
  return response.data;
};

export const updateDonor = async (id, payload) => {
  const response = await api.put(`/donors/${id}`, payload);
  return response.data;
};

export const deleteDonor = async (id) => {
  const response = await api.delete(`/donors/${id}`);
  return response.data;
};
