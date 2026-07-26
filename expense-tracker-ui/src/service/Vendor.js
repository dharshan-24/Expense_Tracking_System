// src/service/Vendor.js

import { api } from "./Api";

export const getVendors = (orgId) => api.get(`vendors/${orgId}/?page_size=1000`);

export const createVendor = (orgId, data) => api.post(`vendors/${orgId}/`, data);

export const updateVendor = (orgId, id, data) => api.put(`vendors/${orgId}/${id}/`, data);

export const deleteVendor = (orgId, id) => api.delete(`vendors/${orgId}/${id}/`);

export const restoreVendor = (orgId, id) => api.delete(`vendors/${orgId}/${id}/`);
