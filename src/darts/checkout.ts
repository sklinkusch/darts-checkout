import { ALL_DARTS, type Dart } from "./board";

export type Route = Dart[];

const FINISHERS = ALL_DARTS.filter((d) => d.isDouble);
const MAX_DARTS = 9;
const PREFERRED_FINISHERS = [
  "D20",
  "D16",
  "D8",
  "D12",
  "D18",
  "D10",
  "D6",
  "D14",
  "D4",
  "D11",
  "D7",
  "D13",
  "D15",
  "D17",
  "D19",
  "D9",
  "D5",
  "D3",
  "D2",
  "Bull",
  "D1",
];

const SEARCH_DARTS = [...ALL_DARTS].sort((a, b) => {
  if (a.points !== b.points) return b.points - a.points;
  if (a.isDouble !== b.isDouble) return a.isDouble ? 1 : -1;
  if (a.label.startsWith("T") !== b.label.startsWith("T")) {
    return a.label.startsWith("T") ? -1 : 1;
  }
  return a.label.localeCompare(b.label);
});

export function findRoutes(score: number): Route[] {
  if (score < 2) return [];
  const memo = new Map<string, Route | null>();

  const search = (remaining: number, left: number): Route | null => {
    if (remaining < 2) return null;
    const key = `${remaining}:${left}`;
    if (memo.has(key)) return memo.get(key) ?? null;

    let best: Route | null = null;
    for (const finisher of FINISHERS) {
      if (finisher.points === remaining) {
        const route = [finisher];
        if (!best || compareRoutes(route, best) < 0) best = route;
      }
    }
    if (best) {
      memo.set(key, best);
      return best;
    }
    if (left < 2) {
      memo.set(key, null);
      return null;
    }

    for (const dart of SEARCH_DARTS) {
      const next = remaining - dart.points;
      if (next >= 2) {
        const suffix = search(next, left - 1);
        if (suffix) {
          const route = [dart, ...suffix];
          if (!best || compareRoutes(route, best) < 0) best = route;
        }
      }
    }

    memo.set(key, best);
    return best;
  };

  const route = search(score, MAX_DARTS);
  return route ? [route] : [];
}

function finisherRank(dart: Dart): number {
  const index = PREFERRED_FINISHERS.indexOf(dart.label);
  return index === -1 ? PREFERRED_FINISHERS.length : index;
}

// Wenige Pfeile zuerst, Madhouse vermeiden, dann bevorzugtes Finish
function compareRoutes(a: Route, b: Route): number {
  const cost = (r: Route) => [
    r.length,
    r.filter((d) => d.label === "D1").length,
    finisherRank(r[r.length - 1]),
    r.slice(0, -1).filter((d) => d.isDouble).length,
    r.slice(0, -1).filter((d) => d.label.startsWith("T")).length,
    r.slice(0, -1).filter((d) => d.label.startsWith("S")).length * -1,
  ];
  const ca = cost(a);
  const cb = cost(b);
  for (let i = 0; i < ca.length; i++) {
    if (ca[i] !== cb[i]) return ca[i] - cb[i];
  }
  return 0;
}

export function bestRoute(score: number): Route | null {
  const routes = findRoutes(score);
  if (routes.length === 0) return null;
  return routes.sort(compareRoutes)[0];
}

export function setupDart(score: number): Dart | null {
  const options = ALL_DARTS.filter((d) => score - d.points >= 2);
  const candidates =
    score > 170
      ? options
      : options.filter((d) => findRoutes(score - d.points).length > 0);
  return (
    candidates.sort((a, b) => {
      const pointDifference = b.points - a.points;
      if (pointDifference !== 0) return pointDifference;
      if (a.isDouble !== b.isDouble) return a.isDouble ? 1 : -1;
      if (a.label.startsWith("T") !== b.label.startsWith("T")) {
        return a.label.startsWith("T") ? 1 : -1;
      }
      return a.label.localeCompare(b.label);
    })[0] ?? null
  );
}
