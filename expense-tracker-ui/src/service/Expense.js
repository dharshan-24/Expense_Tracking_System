// src/service/Expense.js

import { api } from "./Api";

export const getExpenses = (orgId) => api.get(`expenses/${orgId || "default"}/?page_size=1000`);

export const createExpense = (orgId, data) => api.post(`expenses/${orgId || "default"}/`, data);

export const updateExpense = (orgId, id, data) => api.put(`expenses/${orgId || "default"}/${id}/`, data);

export const deleteExpense = (orgId, id) => api.delete(`expenses/${orgId || "default"}/${id}/`);
