import { expect, test } from "@playwright/test";

test.describe("Shopping Cart", () => {
  test("adds 2 products, updates quantities, removes items, and shows empty state", async ({
    page,
  }) => {
    // Add Golden Retriever ($39)
    await page.goto("/products/golden-retriever");
    await page.getByRole("button", { name: /Add to Cart/i }).click();
    await expect(page).toHaveURL(/\/cart$/);

    // Add Corgi ($35)
    await page.goto("/products/corgi");
    await page.getByRole("button", { name: /Add to Cart/i }).click();
    await expect(page).toHaveURL(/\/cart$/);

    // Total should be $74
    await expect(page.getByText("$74", { exact: true }).first()).toBeVisible();

    // Increase Golden Retriever quantity -> total $113
    await page
      .getByRole("button", {
        name: "Increase quantity of Golden Retriever Figurine",
      })
      .click();
    await expect(page.getByText("$113", { exact: true }).first()).toBeVisible();

    // Decrease Golden Retriever quantity -> total $74
    await page
      .getByRole("button", {
        name: "Decrease quantity of Golden Retriever Figurine",
      })
      .click();
    await expect(page.getByText("$74", { exact: true }).first()).toBeVisible();

    // Remove both items
    await page
      .getByRole("button", { name: "Remove Golden Retriever Figurine" })
      .click();
    await page.getByRole("button", { name: "Remove Corgi Figurine" }).click();

    await expect(page.getByText("Your cart is empty")).toBeVisible();
  });
});
