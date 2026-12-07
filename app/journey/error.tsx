"use client";

import RouteError from "../components/ui/RouteError";

export default function JourneyError({ reset }: { reset: () => void }) {
  return <RouteError reset={reset} />;
}
