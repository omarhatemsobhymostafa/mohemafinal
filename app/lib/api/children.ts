import { ApiError, apiRequest } from "./client";
import type { TrackedChild } from "./types";

type ChildrenResponse = {
  children?: unknown;
};

type CreateChildResponse = {
  child?: unknown;
};

function isTrackedChild(value: unknown): value is TrackedChild {
  if (typeof value !== "object" || value === null) return false;

  const child = value as Record<string, unknown>;
  return (
    typeof child._id === "string" &&
    typeof child.name === "string" &&
    typeof child.birthDate === "string"
  );
}

export async function getMyChildren(): Promise<TrackedChild[]> {
  try {
    const response = await apiRequest<ChildrenResponse>(
      "/api/v1/get-my-child",
      {
        method: "POST",
        body: JSON.stringify({}),
      },
    );
    if (!Array.isArray(response.children) || !response.children.every(isTrackedChild)) {
      throw new Error("استجابة بيانات الأطفال من الخادم غير صالحة.");
    }

    return response.children;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return [];
    throw error;
  }
}

export async function createChild(
  name: string,
  birthDay: string,
): Promise<TrackedChild> {
  const response = await apiRequest<CreateChildResponse>("/api/v1/my-child", {
    method: "POST",
    body: JSON.stringify({ name, birthDay }),
  });
  if (!isTrackedChild(response.child)) {
    throw new Error("استجاب الخادم دون بيانات الطفل.");
  }

  return response.child;
}
