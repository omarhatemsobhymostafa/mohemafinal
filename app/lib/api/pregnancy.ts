import { apiRequest } from "./client";
import type { Pregnancy } from "./types";

export async function getCurrentPregnancy(): Promise<Pregnancy | null> {
  const result = await apiRequest<{ pregnancies: Pregnancy[] }>(
    "/api/v1/get-pregnancy",
  );
  // Keep the dashboard's existing first-record behavior while hiding the list response shape.
  return result.pregnancies[0] ?? null;
}

export async function savePregnancyDate(
  lastPeriodDate: string,
  pregnancyExists: boolean,
): Promise<Pregnancy> {
  const result = await apiRequest<{ pregnancy: Pregnancy }>(
    pregnancyExists
      ? "/api/v1/update-pregnancy"
      : "/api/v1/create-pregnancy",
    {
      method: pregnancyExists ? "PATCH" : "POST",
      body: JSON.stringify({ lastPeriodDate }),
    },
  );

  return result.pregnancy;
}
