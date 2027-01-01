import { test, expect } from "@playwright/test";

test("one page: opening line, sections and contact form", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("FMCG manufacturing, brands and supply");
  for (const id of ["experience", "products", "clients", "contact"]) {
    await expect(page.locator(`#${id}`)).toBeAttached();
  }
  await expect(page.getByLabel(/Full name/)).toBeVisible();
});

test("old routes redirect to the page", async ({ page }) => {
  await page.goto("/request-a-quote");
  await expect(page).toHaveURL(/\/#contact$/);
});
