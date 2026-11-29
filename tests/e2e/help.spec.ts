import { expect, type Page, test } from "@playwright/test";

// NUD-217: the guide page with its help chat. CI has no ANTHROPIC_API_KEY, so the help answers
// with the search over the guide (links to sections, no words of its own); with a key it answers
// in words and links the same sections. Both show the chip of section 6.7 for this question.
const adminPassword = process.env.SEED_ADMIN_PASSWORD ?? "change-me-local-only";

const tid = (page: Page, id: string) => page.locator(`[data-testid="${id}"]:visible`);

async function loginAdmin(page: Page) {
  await page.goto("/de/login");
  await page.getByLabel("E-Mail").fill("admin@example.com");
  await page.getByLabel("Passwort").fill(adminPassword);
  await tid(page, "login-submit").click();
  await expect(page).toHaveURL(/\/admin$/);
}

test("the guide answers a question and jumps to the section", async ({ page }) => {
  await loginAdmin(page);
  await page.goto("/de/admin/help");
  await expect(tid(page, "section-title")).toHaveText("Anleitung");
  await expect(tid(page, "guide-toc")).toBeVisible();
  await expect(tid(page, "guide-section-planning-send")).toContainText("An Fahrer senden");

  await tid(page, "help-chat-input").fill("Wie sende ich die Routen an die Fahrer?");
  await tid(page, "help-chat-send").click();
  await expect(tid(page, "help-chat-question")).toHaveText(/Wie sende ich die Routen/);
  const chip = tid(page, "help-chat-source-planning-send");
  await expect(chip).toBeVisible({ timeout: 30_000 });

  await chip.click();
  await expect(page).toHaveURL(/#s-planning-send$/);
  await expect(tid(page, "guide-section-planning-send")).toBeInViewport();

  // The conversation survives a reload in the same tab.
  await page.reload();
  await expect(tid(page, "help-chat-question")).toHaveCount(1);
  await tid(page, "help-chat-reset").click();
  await expect(tid(page, "help-chat-empty")).toBeVisible();

  const wide = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(wide).toBe(false);
});
