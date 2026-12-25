import { test, expect } from "@playwright/test";
for (const width of [320, 375, 390, 430, 768, 1024, 1348, 1920]) {
  test("Responsive layout " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const path of ["/", "/work", "/about", "/work/inner-harmony"]) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(() =>
        [document.body, ...document.querySelectorAll("h1,.wordmark")].map(
          (e) => e.scrollWidth - e.clientWidth,
        ),
      );
      expect(
        Math.max(...overflow),
        path + JSON.stringify(overflow),
      ).toBeLessThan(3);
      if (path === "/work") {
        await expect(page.locator(".project")).toHaveCount(9);
        expect(
          await page
            .locator(".gallery")
            .evaluate(
              (e) => getComputedStyle(e).gridTemplateColumns.split(" ").length,
            ),
        ).toBe(width <= 740 ? 1 : 2);
      }
    }
  });
}
test("mobile navigation, project and submission", async ({ browser }) => {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  });
  await page.goto("http://127.0.0.1:3227/");
  await page.locator(".menu").tap();
  await page.locator("nav").getByText("Work").tap();
  await expect(page).toHaveURL(/\/work$/);
  await page.locator(".project").first().tap();
  await expect(page).toHaveURL(/mark-day$/);
  await page.locator(".start").tap();
  await page.getByLabel("Full name").fill("Test Person");
  await page.getByLabel("Email").fill(Date.now() + "@example.org");
  await page.getByLabel("Project stage").selectOption("Idea");
  await page.getByLabel("Budget").selectOption("To discuss");
  await page.getByLabel("Project details").fill("Automated browser test.");
  await page.getByRole("checkbox").check();
  await page.locator(".submit").tap();
  await expect(page.getByRole("status")).toContainText("saved");
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).not.toBeVisible();
  await page.close();
});
test("contact validation, origin and rate limit", async ({ request }) => {
  const path = "/api/contact";
  const data = {
    name: "Tester",
    email: Date.now() + "@example.com",
    budget: "To discuss",
    stage: "Idea",
    message: "A project inquiry",
    consent: "on",
  };
  expect((await request.post(path, { data: {} })).status()).toBe(400);
  expect(
    (
      await request.post(path, {
        data,
        headers: { origin: "https://example.org" },
      })
    ).status(),
  ).toBe(403);
  for (let i = 0; i < 6; i++)
    expect((await request.post(path, { data })).status()).toBe(
      i === 5 ? 429 : 201,
    );
});
test("project selector and detail links", async ({ page }) => {
  await page.goto("/");
  await page
    .locator(".selector")
    .getByText(/TestTube/)
    .click();
  await expect(page.locator(".credit strong")).toHaveText("TestTube");
  await page.locator(".heroLink").click();
  await expect(page).toHaveURL(/work\/testtube/);
  await expect(page.locator(".case")).toContainText("MoreTasks");
});
test("project media and all pages", async ({ page, request }) => {
  await page.goto("/work");
  const paths = await page
    .locator(".project")
    .evaluateAll((els) => els.map((a) => a.getAttribute("href")!));
  for (const [index, path] of paths.entries()) {
    expect((await request.get(path)).status()).toBe(200);
    for (const asset of [
      "/renders/" + index + ".webp",
      "/screens/" + index + "-0.png",
    ])
      expect((await request.head(asset)).status()).toBe(200);
  }
});
test("mobile carousel, reduced motion and footer contact", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "Next project" }).click();
  await expect(page.locator(".credit strong")).toHaveText("TestTube");
  await page.locator("footer button").click();
  await expect(page.locator("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.goto("/work/testtube");
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(page.locator(".inspect")).toBeVisible();
});
test("filters, extension and foundation", async ({ page }) => {
  await page.goto("/work");
  await page.getByRole("button", { name: "Extensions" }).click();
  await expect(page.locator(".project")).toHaveCount(1);
  await expect(page.locator(".project")).toContainText("TestTube");
  await page.getByRole("button", { name: "Nonprofit" }).click();
  await page.locator(".project").click();
  await expect(page.locator("h1")).toHaveText("SankalpSetu");
});
test("interactive viewer in phone and tablet cases", async ({ page }) => {
  test.setTimeout(60000);
  for (const slug of ["mark-day", "athratech"]) {
    await page.goto("/work/" + slug);
    await page.locator(".inspect").click();
    await expect(page.locator("canvas")).toHaveClass("ready", {
      timeout: 12000,
    });
    await page.getByRole("button", { name: "Rotate right" }).click();
    await page.locator("canvas").press("ArrowLeft");
    await page.locator(".inspect").click();
    await expect(page.locator("canvas")).toHaveCount(0);
  }
});
test("narrow screens keep nine case studies inside viewport", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/work");
  const links = await page
    .locator(".project")
    .evaluateAll((els) => els.map((e) => e.getAttribute("href")!));
  for (const path of links) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      path,
    ).toBeLessThanOrEqual(320);
    await expect(page.locator(".walk section")).toHaveCount(3);
  }
});
test("no WebGL keeps the artwork and article readable", async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value: function (type: string, ...args: unknown[]) {
        return type.startsWith("webgl")
          ? null
          : Reflect.apply(original, this, [type, ...args]);
      },
    });
  });
  await page.goto("/work/mark-day");
  await page.locator(".inspect").click();
  await expect(page.locator("figcaption")).toContainText("Showing render", {
    timeout: 12000,
  });
  await expect(page.locator(".exhibit")).toHaveCSS(
    "background-image",
    /renders\/0.webp/,
  );
  await page.locator(".inspect").click();
  await expect(page.locator("canvas")).toHaveCount(0);
});
