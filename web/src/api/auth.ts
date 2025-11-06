import { api } from "./client";

export type AuthResponse = {
  access_token: string;
  token_type: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  full_name?: string;
  email: string;
  password: string;
};

export const login = async (payload: LoginPayload) => {
  const { data } = await api.post<AuthResponse>("/auth/login", payload);
  return data;
};

export const register = async (payload: RegisterPayload) => {
  const { data } = await api.post("/auth/register", payload);
  return data;
};

export const fetchProfile = async () => {
  const { data } = await api.get("/users/me");
  return data as { id: number; email: string; full_name?: string };
};
