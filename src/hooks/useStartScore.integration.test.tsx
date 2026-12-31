import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useStartScore } from "./useStartScore";

describe("useStartScore", () => {
  it("starts at 501 and resets to 501", () => {
    const { result } = renderHook(() => useStartScore());

    act(() => result.current.setStartScore(60));
    expect(result.current.startScore).toBe(60);

    act(() => result.current.resetStartScore());
    expect(result.current.startScore).toBe(501);
  });

  it("supports a custom initial score", () => {
    const { result } = renderHook(() => useStartScore(301));
    expect(result.current.startScore).toBe(301);

    act(() => result.current.setStartScore(60));
    act(() => result.current.resetStartScore());
    expect(result.current.startScore).toBe(301);
  });
});
