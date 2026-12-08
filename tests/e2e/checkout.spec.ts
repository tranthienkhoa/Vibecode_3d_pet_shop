import { expect, test } from "@playwright/test";

test.describe("Checkout", () => {
  test("shows Stripe Test Mode, creates PET- order, shows success page, and clears cart", async ({
    page,
  }) => {
    // Add Corgi ($35)
    await page.goto("/products/corgi");
    await page.getByRole("button", { name: /Add to Cart/i }).click();
    await expect(page).toHaveURL(/\/cart$/);

    // Proceed to Checkout
    await page.getByRole("link", { name: /Proceed to Checkout/i }).click();
    await expect(page).toHaveURL(/\/checkout$/);

    await expect(
      page.getByRole("heading", { name: /Checkout \(Stripe Test Mode\)/i })
    ).toBeVisible();
    await expect(page.getByText("4242 4242 4242 4242")).toBeVisible();

    // Submit Checkout
    await page.getByRole("button", { name: "Checkout", exact: true }).click();
    await expect(page).toHaveURL(/\/checkout\/success\?orderCode=PET-/);

    await expect(
      page.getByRole("heading", { name: "Order Confirmed!" })
    ).toBeVisible();
    await expect(page.getByText(/PET-[A-Z0-9]+/)).toBeVisible();
    await expect(page.getByText("$35", { exact: true })).toBeVisible();

    // Verify cart is cleared
    await page.goto("/cart");
    await expect(page.getByText("Your cart is empty")).toBeVisible();
  });
});
