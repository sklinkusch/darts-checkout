export interface VisitResult {
  remaining: number;
  bust: boolean;
}

export function applyVisit(
  remaining: number,
  thrown: number,
  endsOnDouble: boolean,
): VisitResult {
  const next = remaining - thrown;
  const bust = next < 0 || next === 1 || (next === 0 && !endsOnDouble);
  return { remaining: bust ? remaining : next, bust };
}
