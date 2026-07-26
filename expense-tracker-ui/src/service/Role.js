// src/service/Role.js

import { api } from "./Api";

export const getRoles = (orgId) => api.get(`role/${orgId || "default"}/?page_size=1000`);

export const createRole = (orgId, data) => api.post(`role/${orgId || "default"}/`, data);

export const updateRole = (orgId, id, data) => api.put(`role/${orgId || "default"}/${id}/`, data);

export const deleteRole = (orgId, id) => api.delete(`role/${orgId || "default"}/${id}/`);

