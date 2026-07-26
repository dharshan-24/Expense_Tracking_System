// src/service/Organization.ts

import { api } from "./Api";

export const createOrganization = async (data: any) => {
  const response = await api.post(
    "organizations/",
    data
  );
  return response.data;
};

export const getOrganization = async (
  organizationId: string
) => {
  const response = await api.get(
    `organizations/${organizationId}/`
  );
  return response.data;
};

export const updateOrganization = async (
  organizationId: string,
  data: any
) => {
  const response = await api.put(
    `organizations/${organizationId}/`,
    data
  );
  return response.data;
};

export const deleteOrganization = async (
  organizationId: string
) => {
  const response = await api.delete(
    `organizations/${organizationId}/`
  );
  return response.data;
};

export const restoreOrganization = async (
  organizationId: string
) => {
  const response = await api.delete(
    `organizations/${organizationId}/`
  );
  return response.data;
};