import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const routes = [
  "/",
  "/work/",
  "/experience/",
  "/about/",
  "/contact/",
  "/work/event-driven-merchant-servicing/",
  "/work/core-banking-reporting/",
  "/work/unifiedops-automation/",
  "/work/enterprise-integrations/",
  "/work/devstart/",
  "/work/custom-ecommerce-platform/",
  "/work/expense-tracker/",
];
test("navigation, filter, menu and theme persistence", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  await page
    .getByRole("combobox", { name: "Color theme" })
    .selectOption("light");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("link", { name: "Work", exact: true }).click();
  await page.getByRole("button", { name: "Academic" }).click();
  await expect(page.getByRole("heading", { name: "DevStart" })).toBeVisible();
  await page.getByRole("link", { name: /DevStart/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "DevStart",
  );
  await expect(
    page.getByAltText(/DevStart application homepage/),
  ).toBeVisible();
});
test("all routes and accessibility", async ({ page }) => {
  for (const path of routes) {
    const response = await page.goto(path);
    expect(response?.status(), path).toBe(200);
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(
      result.violations.filter((v) =>
        ["critical", "serious"].includes(v.impact || ""),
      ),
      path,
    ).toEqual([]);
  }
});
test("resume, photo, contact and disabled routes", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(
    page.getByAltText("Manoj R, Senior Software Engineer"),
  ).toBeVisible();
  const resume = page.getByRole("link", { name: "Download Resume" });
  await expect(resume).toHaveAttribute("download", "");
  expect((await request.get("/Manoj_R_Java_Backend_Resume.pdf")).status()).toBe(
    200,
  );
  expect((await request.get("/profile.png")).status()).toBe(200);
  expect((await request.get("/services/")).status()).toBe(404);
  expect((await request.get("/notes/")).status()).toBe(404);
  await page.goto("/contact/");
  await expect(page.getByRole("link", { name: /manoraj1107/ })).toHaveAttribute(
    "href",
    /^mailto:/,
  );
});
