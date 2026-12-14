import { test, expect } from "@playwright/test";
test.skip(
  process.env.NEXT_PUBLIC_PORTFOLIO_TEST_FEATURES !== "true",
  "Local enabled-feature fixture build only",
);
test("services, article fixture and enquiry", async ({ page }) => {
  await page.goto("/services/");
  await expect(page.getByRole("heading", { name: "Services." })).toBeVisible();
  await page.getByRole("link", { name: /Backend API development/ }).click();
  await expect(
    page.getByRole("heading", { name: "Backend API development." }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Discuss a project →" }),
  ).toBeVisible();
  await page.goto("/notes/local-test-fixture/");
  await expect(
    page.getByRole("heading", { name: "Local test fixture." }),
  ).toBeVisible();
  await expect(page.locator("code .hljs-keyword").first()).toBeVisible();
  await page.goto("/contact/");
  const form = page.locator("form");
  await expect(form).toBeVisible();
  await expect(form.locator("[name=email]")).toHaveAttribute("required", "");
  await form.locator("[type=submit]").click();
  await expect(form.getByRole("alert")).toContainText("Enter your name");
  await form.locator("[name=name]").fill("Test User");
  await form.locator("[name=email]").fill("test@example.test");
  await form.locator("[name=description]").fill("A local test request");
  await expect(form.locator("[type=submit]")).toBeEnabled();
});

test("multiple gallery images can be previewed with keyboard", async ({
  page,
}) => {
  await page.goto("/work/devstart/");
  const trigger = page.getByRole("button", { name: /View image 1/ });
  await trigger.click();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("dialog")).toContainText("Local test fixture");
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
});
