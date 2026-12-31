import { useMemo } from "react";
import { bestRoute } from "../darts/checkout";

export function useCheckoutSuggestion(score: number) {
  return useMemo(() => bestRoute(score), [score]);
}
