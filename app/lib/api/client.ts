import { API_BASE_URL, AUTH_TOKEN_KEY } from "./config";
import { ApiError, getApiErrorMessage, readResponseBody } from "./errors";

export { ApiError } from "./errors";

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set("Accept", "application/json");

  // JSON requests share this small default. Each endpoint still controls its
  // own method and body through the normal RequestInit options.
  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  // Server-rendered requests have no browser storage; only attach saved tokens in the browser.
  if (typeof window !== "undefined") {
    const token = window.localStorage.getItem(AUTH_TOKEN_KEY);
    if (token) {
      headers.set("Authorization", "Bearer " + token);
    }
  }

  const response = await fetch(API_BASE_URL + path, {
    ...options,
    headers,
  });
  const payload = await readResponseBody(response);

  if (!response.ok) {
    throw new ApiError(getApiErrorMessage(payload), response.status);
  }

  return payload as T;
}
