import { expect, test } from "@playwright/test";

// 1x1 transparent PNG bytes
const TINY_PNG_BASE64 =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=";

test.describe("Custom Order", () => {
  test("validates missing photo/name, previews uploaded image, and submits order", async ({
    page,
  }) => {
    await page.goto("/custom");

    // Submit without photo -> red error
    await page.getByRole("button", { name: "Submit Custom Order" }).click();
    await expect(
      page.getByText("Please upload a photo of your pet.")
    ).toBeVisible();

    // Upload PNG file -> preview appears
    const fileInput = page.locator("#pet-photo").first();
    await fileInput.setInputFiles({
      name: "buddy.png",
      mimeType: "image/png",
      buffer: Buffer.from(TINY_PNG_BASE64, "base64"),
    });
    await expect(page.getByAltText("Pet preview")).toBeVisible();

    // Submit without pet name -> red error
    await page.getByRole("button", { name: "Submit Custom Order" }).click();
    await expect(
      page.getByText("Please enter your pet's name.")
    ).toBeVisible();

    // Fill pet name and submit -> success message
    await page.getByLabel(/Pet Name/i).fill("Buddy");
    await page.getByRole("button", { name: "Submit Custom Order" }).click();
    await expect(page.getByRole("status").first()).toContainText(
      "Thank you! We received your custom order request."
    );
  });
});
