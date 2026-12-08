import { expect, test } from "@playwright/test";

test.describe("Homepage", () => {
  test("loads Header, Hero, 10 products, and supports search, filter, and sort", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(
      page.getByRole("banner").getByRole("link", { name: "3D Pet Shop" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Custom 3D Pet Figurines" })
    ).toBeVisible();

    const cards = page.locator("#shop article");
    await expect(cards).toHaveCount(10);

    // Search "corgi" returns 1 product
    const searchInput = page.getByLabel("Search figurines by name");
    await searchInput.fill("corgi");
    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toContainText("Corgi Figurine");

    // Clear search and filter Cat
    await searchInput.fill("");
    await page.getByRole("button", { name: "Cat", exact: true }).click();
    const catCount = await cards.count();
    expect(catCount).toBeGreaterThan(0);
    for (let i = 0; i < catCount; i += 1) {
      const text = await cards.nth(i).innerText();
      expect(text.toLowerCase()).toMatch(/cat|kitten/);
    }

    // Reset to All and sort Price: Low to High
    await page.getByRole("button", { name: "All", exact: true }).click();
    await page.getByLabel("Sort figurines").selectOption("price-asc");
    await expect(cards).toHaveCount(10);

    const firstPriceText = await cards.first().innerText();
    const lastPriceText = await cards.last().innerText();
    expect(firstPriceText).toContain("$29");
    expect(lastPriceText).toContain("$45");
  });
});
