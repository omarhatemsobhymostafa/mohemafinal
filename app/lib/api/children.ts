import { apiRequest, ApiError } from "./client";
import type { TrackedChild } from "./types";

type ChildrenResponse = {
  children?: TrackedChild[];
};

type CreateChildResponse = {
  child?: TrackedChild;
  message?: string;
};

export async function getMyChildren(): Promise<TrackedChild[]> {
  try {
    const response = await apiRequest<ChildrenResponse>("/api/v1/get-my-child", {
      method: "POST",
    });
    return response.children ?? [];
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return [];
    }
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

  if (!response.child) {
    throw new Error("استجاب الخادم دون بيانات الطفل.");
  }

  return response.child;
}
