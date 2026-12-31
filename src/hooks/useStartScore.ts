import { useCallback, useState } from "react";

export function useStartScore(initialScore = 501) {
  const [startScore, setStartScore] = useState(initialScore);
  const resetStartScore = useCallback(
    () => setStartScore(initialScore),
    [initialScore],
  );

  return { startScore, setStartScore, resetStartScore };
}
