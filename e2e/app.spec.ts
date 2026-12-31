import { expect, test } from "@playwright/test";

test("shows 501 routes and resets the start score", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByText("Darts Checkout")).toBeVisible();
  const scoreFields = page.getByRole("spinbutton", { name: "Start Score" });
  await expect(scoreFields).toHaveCount(2);

  await scoreFields.first().fill("60");
  await expect(page.getByText("S20 → D20").first()).toBeVisible();

  await page.getByRole("button", { name: "Reset" }).first().click();
  await expect(scoreFields.first()).toHaveValue("501");
});
