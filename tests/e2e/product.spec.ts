import { expect, test } from "@playwright/test";

test.describe("Product Detail", () => {
  test("displays Golden Retriever, updates price by size, selects color, and adds to cart", async ({
    page,
  }) => {
    await page.goto("/products/golden-retriever");

    await expect(
      page.getByRole("heading", { name: "Golden Retriever Figurine" })
    ).toBeVisible();
    await expect(page.getByText("$39", { exact: true }).first()).toBeVisible();

    // Size S -> $39, M -> $49, L -> $59
    await page.getByRole("button", { name: /M · 10cm/i }).click();
    await expect(page.getByText("$49", { exact: true }).first()).toBeVisible();

    await page.getByRole("button", { name: /L · 15cm/i }).click();
    await expect(page.getByText("$59", { exact: true }).first()).toBeVisible();

    await page.getByRole("button", { name: /S · 8cm/i }).click();
    await expect(page.getByText("$39", { exact: true }).first()).toBeVisible();

    // Color selection
    await page.getByRole("button", { name: "Brown", exact: true }).click();
    await expect(page.getByText("Brown", { exact: true }).first()).toBeVisible();

    await page.getByRole("button", { name: "Pink", exact: true }).click();
    await expect(page.getByText("Pink", { exact: true }).first()).toBeVisible();

    // Add to Cart navigates to /cart
    await page.getByRole("button", { name: /Add to Cart/i }).click();
    await expect(page).toHaveURL(/\/cart$/);
    await expect(
      page.getByRole("heading", { name: "Golden Retriever Figurine" })
    ).toBeVisible();
  });
});
