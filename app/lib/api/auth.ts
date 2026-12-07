import { apiRequest } from "./client";
import type { AuthUser } from "./types";

type AuthResponse = {
  token: string;
  user: AuthUser;
};

export async function getCurrentUser(): Promise<AuthUser> {
  const result = await apiRequest<{ user: AuthUser }>("/api/v1/me");
  return result.user;
}

export function signInWithPassword(
  email: string,
  password: string,
): Promise<AuthResponse> {
  return apiRequest<AuthResponse>("/api/v1/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export function signInWithGoogleCredential(
  credential: string,
): Promise<AuthResponse> {
  return apiRequest<AuthResponse>("/api/v1/google", {
    method: "POST",
    body: JSON.stringify({ credential }),
  });
}

export function signUpWithPassword(
  name: string,
  email: string,
  password: string,
): Promise<AuthResponse> {
  return apiRequest<AuthResponse>("/api/v1/signup", {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });
}
