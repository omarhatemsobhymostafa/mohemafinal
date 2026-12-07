"use client";

import RouteError from "../components/ui/RouteError";

export default function ProductError({ reset }: { reset: () => void }) {
  return <RouteError reset={reset} />;
}
