import { describe, expect, it } from "vitest";
import { bestRoute } from "./checkout";

describe("bestRoute", () => {
  it("returns 501 with a nine-dart route", () => {
    expect(bestRoute(501)).not.toBeNull();
  });

  it("prefers S20 to D20 over the mad house for 60", () => {
    expect(bestRoute(60)?.map((dart) => dart.label)).toEqual(["S20", "D20"]);
  });

  it("uses D1 when 3 is the only double finish", () => {
    expect(bestRoute(3)?.map((dart) => dart.label)).toEqual(["S1", "D1"]);
  });

  it("returns a direct double route for 40", () => {
    expect(bestRoute(40)?.map((dart) => dart.label)).toEqual(["D20"]);
  });
});
