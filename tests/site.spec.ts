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
  await page.getByRole("button", { name: "Light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Work", exact: true })
    .click();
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
test("gallery closes with escape and restores focus", async ({ page }) => {
  await page.goto("/work/devstart/");
  const trigger = page.getByRole("button", { name: /View image 1/ });
  await trigger.click();
  await expect(
    page.getByRole("dialog", { name: "Image preview" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("dialog", { name: "Image preview" }),
  ).not.toBeVisible();
  await expect(trigger).toBeFocused();
});
test("optional technologies do not display category as technology", async ({
  page,
}) => {
  await page.goto("/work/expense-tracker/");
  await expect(page.getByText("TECHNOLOGIES", { exact: true })).toHaveCount(0);
  await page.goto("/work/custom-ecommerce-platform/");
  await expect(page.getByText("TECHNOLOGIES", { exact: true })).toHaveCount(0);
});
test("system theme remains usable when storage is unavailable", async ({
  browser,
}) => {
  const context = await browser.newContext({ colorScheme: "light" });
  await context.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("storage denied");
      },
    });
  });
  const page = await context.newPage();
  await page.goto("/");
  await page.getByRole("button", { name: "Dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "System theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await context.close();
});
