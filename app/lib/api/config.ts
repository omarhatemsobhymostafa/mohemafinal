export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ??
  "https://femora-backend-v3hw.onrender.com"
).replace(/\/+$/, "");

export const AUTH_TOKEN_KEY = "femora.auth.token";
