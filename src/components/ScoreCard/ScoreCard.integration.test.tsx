import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ScoreCard } from "./ScoreCard";

describe("ScoreCard", () => {
  it("shows a checkout and resets the score", async () => {
    const user = userEvent.setup();
    render(<ScoreCard />);

    const scoreField = screen.getByRole("spinbutton", { name: "Start Score" });
    await user.clear(scoreField);
    await user.type(scoreField, "60");

    expect(screen.getByText("S20 → D20")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(scoreField).toHaveValue(501);
  });
});
