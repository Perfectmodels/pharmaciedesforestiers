import { QueryClient } from "@tanstack/react-query";

const API_BASE_URL = (import.meta as any).env.VITE_API_BASE_URL || "http://localhost:4000/api";
const TOKEN_KEY = "cda_token";

export type ApiUser = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: "ADMIN" | "MEDECIN" | "INFIRMIER" | "SECRETAIRE" | "PHARMACIEN" | "PATIENT";
};

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string | null) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(init.headers || {}),
  } as HeadersInit;
  const token = getToken();
  if (token) (headers as any)["Authorization"] = `Bearer ${token}`;
  const res = await fetch(`${API_BASE_URL}${path}`, { ...init, headers });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Erreur API ${res.status}`);
  }
  return (await res.json()) as T;
}

export const authApi = {
  async login(email: string, password: string, otp?: string): Promise<{ token: string }> {
    return apiFetch("/auth/login", { method: "POST", body: JSON.stringify({ email, password, otp }) });
  },
  async register(payload: { email: string; password: string; firstName: string; lastName: string; role: ApiUser["role"] }): Promise<{ id: string; email: string }> {
    return apiFetch("/auth/register", { method: "POST", body: JSON.stringify(payload) });
  },
  async me(): Promise<ApiUser> {
    return apiFetch("/auth/me");
  },
};

export const patientsApi = {
  list: () => apiFetch("/patients"),
};

export const appointmentsApi = {
  list: () => apiFetch("/appointments"),
};

export const invoicesApi = {
  list: () => apiFetch("/invoices"),
};

export const stocksApi = {
  list: () => apiFetch("/stocks"),
};

export const adminApi = {
  stats: () => apiFetch("/admin/stats"),
};

export const queryClient = new QueryClient();
