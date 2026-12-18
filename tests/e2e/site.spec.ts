import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/products",
  "/products/shipsafe-ai",
  "/blog",
  "/blog/security-before-you-ship",
  "/about",
];

for (const route of routes) {
  test(`${route} renders without document errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));

    const response = await page.goto(route);
    expect(response?.ok()).toBeTruthy();
    await expect(page.locator("main")).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test("command menu opens from the keyboard and navigates", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Desktop command palette shortcut");
  await page.goto("/");
  await page.getByRole("button", { name: "Open command menu" }).click();
  await expect(page.getByPlaceholder("Go anywhere…")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.keyboard.press(
    process.platform === "darwin" ? "Meta+k" : "Control+k",
  );
  await expect(page.getByPlaceholder("Go anywhere…")).toBeVisible();
  await page.getByRole("option", { name: "Products", exact: true }).click();
  await expect(page).toHaveURL(/\/products$/);
});

test("theme choice persists", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.removeItem("theme"));
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/light/);
  await page.getByRole("button", { name: "Toggle color theme" }).click();
  const theme = await page.locator("html").getAttribute("class");
  expect(theme).toMatch(/dark|light/);
  await page.reload();
  expect(await page.locator("html").getAttribute("class")).toContain(
    theme?.includes("dark") ? "dark" : "light",
  );
});

test("core pages have no serious accessibility violations", async ({
  page,
}) => {
  for (const route of ["/", "/products", "/blog", "/about"]) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .disableRules(["color-contrast"])
      .analyze();
    expect(
      results.violations.filter((violation) =>
        ["serious", "critical"].includes(violation.impact ?? ""),
      ),
    ).toEqual([]);
  }
});

test("reduced motion preference keeps the homepage usable", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Explore products/i }),
  ).toBeVisible();
});

test("experience details and contribution tooltips are interactive", async ({
  page,
}) => {
  await page.goto("/");

  const hackathon = page.getByRole("button", { name: /What2Eat · 3rd place/i });
  await hackathon.scrollIntoViewIfNeeded();
  await hackathon.click();
  await expect(page.getByText(/won a €1,000 prize/i)).toBeVisible();

  const contributionDay = page
    .locator('[data-slot="tooltip-trigger"] rect')
    .last();
  await contributionDay.scrollIntoViewIfNeeded();
  await contributionDay.hover();
  await expect(page.getByRole("tooltip")).toContainText(/contribution.*on/i);

  const emptyContributionDay = page
    .locator('[data-slot="tooltip-trigger"] rect[data-count="0"]')
    .first();
  await emptyContributionDay.scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  await expect(page.getByRole("tooltip")).toBeHidden();
  await emptyContributionDay.hover();
  await expect(page.getByRole("tooltip")).toContainText(/0 contributions on/i);
});

test("the rolling contribution graph shows its endpoints without desktop overflow", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "The compact mobile graph remains touch-scrollable");
  await page.goto("/");

  const calendar = page.getByLabel("GitHub Contributions");
  await calendar.scrollIntoViewIfNeeded();
  const labels = calendar.locator('[data-slot="month-labels"] text');

  const dates = await calendar
    .locator("rect[data-date]")
    .evaluateAll((days) => days.map((day) => day.getAttribute("data-date")!));
  const monthLabel = (date: string) =>
    new Intl.DateTimeFormat("en", {
      month: "short",
      timeZone: "UTC",
    }).format(new Date(date));
  await expect(labels.first()).toHaveText(monthLabel(dates[0]));
  await expect(labels.last()).toHaveText(monthLabel(dates.at(-1)!));
  expect(
    await calendar.evaluate(
      (element) => element.scrollWidth <= element.clientWidth + 1,
    ),
  ).toBeTruthy();
});

test("selected projects are presented with working destinations", async ({
  page,
}) => {
  await page.goto("/");

  await page.getByRole("link", { name: "View work" }).click();
  await expect(page).toHaveURL(/#work$/);
  const section = page.getByRole("region", {
    name: "Selected work",
  });
  await expect(section).toBeInViewport();
  const projects = section.getByRole("heading", { level: 3 });
  await expect(projects.nth(0)).toHaveText("ShipSafe AI");
  await expect(projects.nth(1)).toHaveText("GlobeAlbum");
  await expect(projects.nth(2)).toHaveText("Diploma Project");
  const diploma = section.getByRole("article").first();
  await expect(diploma.getByText("Dynamic analysis of GitHub repos running in the cloud.")).toBeVisible();
  await expect(diploma.getByRole("listitem")).toHaveText([
    "Next.js", "Tailwind CSS", "shadcn/ui", "Python", "FastAPI", "PostgreSQL",
    "Docker", "Grafana k6", "Pydantic", "psutil", "ZAP",
  ]);
  await expect(diploma.getByRole("link")).toHaveCount(1);
  await expect(diploma.getByRole("link")).toHaveAttribute(
    "href", "https://github.com/MatejBendik/diploma-project",
  );
  for (const name of await projects.allTextContents()) {
    const stack = section.getByRole("list", { name: `${name.trim()} technologies` });
    await expect(stack.getByRole("listitem").first()).toBeVisible();
    expect(await stack.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  }
  await expect(section.getByRole("link", { name: /ShipSafe AI/ })).toHaveAttribute(
    "href", "/products/shipsafe-ai",
  );
  await expect(
    section.getByRole("heading", { name: "MakeDock" }),
  ).toBeVisible();
  await expect(
    section.getByRole("heading", { name: "What2Eat" }),
  ).toBeVisible();
  await expect(
    section.getByRole("heading", { name: "LrnWithAI" }),
  ).toBeVisible();
  await expect(
    section.getByRole("link", { name: "Open MakeDock" }),
  ).toHaveAttribute("href", "https://makedock.vercel.app");
  await expect(
    section.getByRole("link", { name: "Read the story" }),
  ).toHaveAttribute("href", "/blog/the-hackathon-we-won");
});

test("travel globe follows the portfolio theme without visitor tracking", async ({
  page,
}) => {
  const presenceRequests: string[] = [];
  page.on("request", (request) => {
    if (new URL(request.url()).pathname === "/api/presence") {
      presenceRequests.push(request.url());
    }
  });
  // Keep the host integration deterministic; the live cross-origin viewer is checked separately.
  await page.route("https://globealbum.com/embed/matejbendik?*", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: "<html><body>Travel globe</body></html>",
    }),
  );
  await page.goto("/");

  const globe = page.getByTitle("Matej Bendík’s travel photos on GlobeAlbum");
  await globe.scrollIntoViewIfNeeded();
  await expect(globe).toBeVisible();
  await expect(globe).toHaveAttribute(
    "src",
    "https://globealbum.com/embed/matejbendik?theme=light",
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBeTruthy();

  await page.getByRole("button", { name: "Toggle color theme" }).click();
  await expect(globe).toHaveAttribute(
    "src",
    "https://globealbum.com/embed/matejbendik?theme=dark",
  );
  await page.reload();
  await expect(globe).toHaveAttribute(
    "src",
    "https://globealbum.com/embed/matejbendik?theme=dark",
  );
  expect(presenceRequests).toEqual([]);
});

test("unknown routes use the custom not-found page", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: /not been shipped/i }),
  ).toBeVisible();
});

for (const [index, slug, back] of [
  ["products", "shipsafe-ai", "All products"],
  ["blog", "security-before-you-ship", "All writing"],
]) {
  test(`${index} links to detail pages and back`, async ({ page }) => {
    await page.goto(`/${index}`);
    const main = page.getByRole("main");
    await main.locator(`a[href="/${index}/${slug}"]`).click();
    await expect(page).toHaveURL(new RegExp(`/${index}/${slug}$`));
    await expect(main.getByRole("heading", { level: 1 })).toBeVisible();
    if (index === "products") {
      await expect(main.getByRole("link", { name: "View on Gumroad" })).toHaveAttribute(
        "href", "https://matejbendik.gumroad.com/l/shipsafeai",
      );
    } else {
      await expect(main.getByRole("link", { name: "Share on X" })).toHaveAttribute(
        "href", /x\.com\/intent\/post/,
      );
    }
    await main.getByRole("link", { name: back }).click();
    await expect(page).toHaveURL(new RegExp(`/${index}$`));
  });
}

test("Work becomes current when navigating from About", async ({ page, isMobile }) => {
  await page.goto("/about");
  const menu = page.getByRole("button", { name: "Open navigation" });
  if (isMobile) await menu.click();
  const nav = page.getByRole("navigation");
  await expect(nav.getByRole("link", { name: /About/ })).toHaveAttribute("aria-current", "page");
  await nav.getByRole("link", { name: /Work/ }).click();
  await expect(page).toHaveURL(/\/#work$/);
  await expect(page.locator("#work")).toBeInViewport();
  if (isMobile) await menu.click();
  await expect(nav.getByRole("link", { name: /Work/ })).toHaveAttribute("aria-current", "location");
});
