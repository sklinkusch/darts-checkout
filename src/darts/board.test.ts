import { describe, expect, it } from "vitest";
import { ALL_DARTS } from "./board";

describe("board darts", () => {
  it("uses the correct triple and double values", () => {
    expect(ALL_DARTS.find((dart) => dart.label === "T20")?.points).toBe(60);
    expect(ALL_DARTS.find((dart) => dart.label === "D20")?.points).toBe(40);
  });

  it("marks Bull and numbered doubles as finishers", () => {
    expect(ALL_DARTS.find((dart) => dart.label === "Bull")?.isDouble).toBe(
      true,
    );
    expect(ALL_DARTS.find((dart) => dart.label === "D1")?.isDouble).toBe(true);
  });
});
