export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function readResponseBody(response: Response): Promise<unknown> {
  const responseText = await response.text();
  if (!responseText) return undefined;

  try {
    return JSON.parse(responseText) as unknown;
  } catch {
    // Keep distinct messages for malformed successful responses and HTTP errors.
    const message = response.ok
      ? "استجابة الخادم غير صالحة"
      : `استجابة غير متوقعة من الخادم (HTTP ${response.status}). يرجى مراجعة إعدادات الخادم.`;

    throw new ApiError(message, response.status);
  }
}

export function getApiErrorMessage(payload: unknown): string {
  if (typeof payload !== "object" || payload === null) {
    return "تعذر إكمال الطلب. حاولي مرة أخرى.";
  }

  const errorPayload = payload as { message?: unknown; error?: unknown };
  if (typeof errorPayload.message === "string" && errorPayload.message) {
    return errorPayload.message;
  }
  if (typeof errorPayload.error === "string" && errorPayload.error) {
    return errorPayload.error;
  }

  return "تعذر إكمال الطلب. حاولي مرة أخرى.";
}
