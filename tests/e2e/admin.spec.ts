import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

function getAdminPasswordFromEnvLocal(): string {
  const envPath = path.join(process.cwd(), ".env.local");
  const content = fs.readFileSync(envPath, "utf8");
  for (const line of content.split(/\r?\n/)) {
    if (line.startsWith("ADMIN_PASSWORD=")) {
      return line.slice("ADMIN_PASSWORD=".length).trim();
    }
  }
  throw new Error("ADMIN_PASSWORD not found in .env.local");
}

test.describe("Admin", () => {
  test("logs in, views Custom Orders, and performs Add/Edit/Delete on /admin/products", async ({
    page,
  }) => {
    const adminPassword = getAdminPasswordFromEnvLocal();

    await page.goto("/admin");
    await expect(
      page.getByRole("heading", { name: "Admin Login" })
    ).toBeVisible();

    await page.getByLabel("Password").fill(adminPassword);
    await page.getByRole("button", { name: "Sign In" }).click();

    await expect(
      page.getByRole("heading", { name: "Custom Orders Admin" })
    ).toBeVisible();

    // Navigate to /admin/products
    await page.getByRole("link", { name: "Products" }).click();
    await expect(page).toHaveURL(/\/admin\/products$/);

    const testProductName = `E2E Test Pug ${Date.now()}`;

    // Add New Product
    await page.getByRole("button", { name: "Add New Product" }).click();
    await page.getByLabel("Name *").fill(testProductName);
    await page.getByLabel("Price (USD) *").fill("44");
    await page
      .getByLabel("Or paste Image URL")
      .fill(
        "https://images.unsplash.com/photo-1597633544424-4da83804df40?auto=format&fit=crop&w=800&q=80"
      );
    await page.getByLabel("Description *").fill("E2E automated test figurine");
    await page.getByRole("button", { name: "Save", exact: true }).click();

    await expect(
      page.getByRole("heading", { name: testProductName })
    ).toBeVisible();

    // Edit Product price 44 -> 48
    const productRow = page
      .locator("div")
      .filter({ has: page.getByRole("heading", { name: testProductName }) })
      .filter({ has: page.getByRole("button", { name: "Edit" }) })
      .last();
    await productRow.getByRole("button", { name: "Edit" }).click();
    await page.getByLabel("Price (USD) *").fill("48");
    await page.getByRole("button", { name: "Save", exact: true }).click();

    await expect(productRow.getByText("$48")).toBeVisible();

    // Delete Product (accept confirm dialog)
    page.once("dialog", (dialog) => dialog.accept());
    await productRow.getByRole("button", { name: "Delete" }).click();

    await expect(
      page.getByRole("heading", { name: testProductName })
    ).toHaveCount(0);
  });
});
