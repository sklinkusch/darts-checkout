import { useCallback, useState } from "react";

export function useStartScore(initialScore = 501) {
  const [startScore, setStartScore] = useState(initialScore);
  const resetStartScore = useCallback(() => setStartScore(501), []);

  return { startScore, setStartScore, resetStartScore };
}
