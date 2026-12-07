"use client";

import RouteError from "../../components/ui/RouteError";

export default function WeekError({ reset }: { reset: () => void }) {
  return <RouteError reset={reset} />;
}
