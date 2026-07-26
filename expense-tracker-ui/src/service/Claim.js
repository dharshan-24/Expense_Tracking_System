// src/service/Claim.js

import { api } from "./Api";

export const getClaims = (orgId) => api.get(`claims/${orgId || "default"}/?page_size=1000`);

export const createClaim = (orgId, data) => api.post(`claims/${orgId || "default"}/`, data);

export const updateClaim = (orgId, id, data) => api.put(`claims/${orgId || "default"}/${id}/`, data);

export const deleteClaim = (orgId, id) => api.delete(`claims/${orgId || "default"}/${id}/`);

export const approveClaim = (orgId, id) => api.patch(`claims/${orgId || "default"}/${id}/approve/`);

export const rejectClaim = (orgId, id, remarks) => api.patch(`claims/${orgId || "default"}/${id}/reject/`, { remarks });

export const restoreClaim = (orgId, id) => api.patch(`claims/${orgId || "default"}/${id}/restore/`);
