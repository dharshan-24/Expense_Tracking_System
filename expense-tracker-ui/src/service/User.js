// src/service/User.js

import { api } from "./Api";

export const getUsers = (orgId, status = "active") => {
  if (status === "all") return api.get(`users/${orgId}/?status=all&page_size=1000`);
  if (status === "inactive") return api.get(`users/${orgId}/?status=inactive&page_size=1000`);
  return api.get(`users/${orgId}/?page_size=1000`);
};

export const createUser = (orgId, data) => api.post(`users/${orgId}/`, data);

export const updateUser = (orgId, id, data) => api.put(`users/${orgId}/${id}/`, data);

export const deleteUser = (orgId, id) => api.delete(`users/${orgId}/${id}/`);
