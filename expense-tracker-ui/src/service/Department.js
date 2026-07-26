// src/service/Department.js

import { api } from "./Api";

export const getDepartments = (orgId) =>
  api.get(`departments/${orgId}/?page_size=1000`);

export const createDepartment = (orgId, data) =>
  api.post(`departments/${orgId}/`, data);

export const updateDepartment = (orgId, id, data) =>
  api.put(`departments/${orgId}/${id}/`, data);

export const deleteDepartment = (orgId, id) =>
  api.delete(`departments/${orgId}/${id}/`);