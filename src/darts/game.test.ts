import { describe, expect, it } from "vitest";
import { applyVisit } from "./game";

describe("applyVisit", () => {
  it("subtracts a valid visit", () => {
    expect(applyVisit(60, 20, false)).toEqual({
      remaining: 40,
      bust: false,
    });
  });

  it("does not allow the remaining score to reach one", () => {
    expect(applyVisit(21, 20, false)).toEqual({
      remaining: 21,
      bust: true,
    });
  });

  it("requires a double to finish", () => {
    expect(applyVisit(40, 40, false)).toEqual({
      remaining: 40,
      bust: true,
    });
    expect(applyVisit(40, 40, true)).toEqual({
      remaining: 0,
      bust: false,
    });
  });
});
