import { expect, test } from "@playwright/test";

test("AGB werden nicht mehr als öffentliche Seite ausgeliefert", async ({ request }) => {
  const response = await request.get("/agb/");
  expect(response.status()).toBe(404);
});

test("Impressum enthält die bestätigten Berufsangaben ohne interne Prüfhilfen", async ({ page }) => {
  await page.goto("/impressum/");

  await expect(page.getByText("Ardeystraße 93")).toBeVisible();
  await expect(page.getByText("44139 Dortmund")).toBeVisible();
  await expect(page.getByRole("link", { name: "0231 5493-0" })).toHaveAttribute("href", "tel:+4923154930");
  await expect(page.getByRole("link", { name: "info@hwk-do.de" })).toHaveAttribute("href", "mailto:info@hwk-do.de");
  await expect(page.getByText("Reinoldistraße 7-9")).toHaveCount(0);
  await expect(page.getByText("Staat der Verleihung: Deutschland")).toBeVisible();
  await expect(page.getByRole("link", { name: "Gesetze im Internet" })).toHaveAttribute(
    "href",
    "https://www.gesetze-im-internet.de/hwo/",
  );
  await expect(page.locator(".legal-notice")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Registerangaben" })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: /journalistisch-redaktionelle Inhalte/ })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Hinweis zu externen Links" })).toHaveCount(0);
  await expect(page.getByText(/nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren/)).toBeVisible();

  await page.goto("/datenschutz/");
  await expect(page.locator(".legal-notice")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "2. Website-Hosting und technische Betreuung" })).toBeVisible();
  await expect(page.getByText(/Die Website wird als statischer Export im IONOS-Webhosting-Plus-Tarif betrieben/)).toBeVisible();
  await expect(page.getByText(/Speicherdauer für Zugriffs- und Logdaten beträgt acht Wochen/)).toBeVisible();
  await expect(page.getByText(/180 Tage berücksichtigt/)).toBeVisible();
  await expect(page.getByText(/Link „In Maps öffnen“ anklicken/)).toBeVisible();
  await expect(page.locator(".legal-page")).toContainText(/ME Digitale Maximilian Dirr & Enrico Mancuso GbR/);
  await expect(page.locator(".legal-page")).not.toContainText("muss vor Veröffentlichung");
});
