import { api } from "./api";

export interface LoginRequest {
  email: string;
  senha: string;
}

export interface LoginResponse {
  token: string;
}

export async function login(credentials: LoginRequest) {
  const response = await api.post<LoginResponse>("/auth/login", credentials);

  localStorage.setItem("token", response.data.token);

  return response.data;
}

export function logout() {
  localStorage.removeItem("token");
}

export function getToken(): string | null {
  return localStorage.getItem("token");
}

export function isAuthenticated(): boolean {
  return getToken() !== null;
}
