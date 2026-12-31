export interface Dart {
  label: string;
  points: number;
  isDouble: boolean;
}

const numbers = Array.from({ length: 20 }, (_, i) => i + 1);

export const ALL_DARTS: Dart[] = [
  ...numbers.flatMap((n) => [
    { label: `S${n}`, points: n, isDouble: false },
    { label: `D${n}`, points: 2 * n, isDouble: true },
    { label: `T${n}`, points: 3 * n, isDouble: false },
  ]),
  { label: "25", points: 25, isDouble: false },
  { label: "Bull", points: 50, isDouble: true },
];
