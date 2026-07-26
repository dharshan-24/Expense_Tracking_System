import { api } from "./Api";

export const loginUser = async (
  email: string,
  password: string
) => {
  const response = await api.post("login/", {
    email,
    password,
  });

  return response.data;
};
