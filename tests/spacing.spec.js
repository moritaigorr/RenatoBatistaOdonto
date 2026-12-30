import { expect, test } from "@playwright/test";

for (const path of ["/", "/acesso-rapido"]) {
  for (const width of [320, 768]) {
    test(`espaçamento do Pix em ${path} com ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const summary = page.locator(".pix-payment > summary");
      await summary.click();
      await expect(summary).toHaveCSS(
        "padding-left",
        width <= 400 ? "18px" : "24px",
      );
      const dimensions = await page.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
      }));
      expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
      await expect(
        page.getByRole("img", { name: "QR Code Pix para pagamento" }),
      ).toBeVisible();
    });
  }
}

test("avaliações e pagamento têm espaço suficiente no tablet", async ({
  page,
}) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/");
  for (const selector of [".reviews-intro", ".rating-card", ".pix-payment"]) {
    const bounds = await page.locator(selector).boundingBox();
    expect(bounds.width).toBeGreaterThan(350);
  }
});

test("abertura respeita a preferência por movimento reduzido", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero-image")).toHaveCSS("animation-name", "none");
  await expect(page.locator(".implant-crown")).toHaveCSS(
    "animation-name",
    "none",
  );
  await expect(
    page.getByRole("heading", { name: /cuidar do sorriso/i }),
  ).toBeVisible();
});

test("a ilustração acompanha a rolagem quando o navegador oferece suporte", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  test.skip(
    !(await page.evaluate(() => CSS.supports("animation-timeline: view()"))),
    "Navegador sem suporte a animação por rolagem",
  );
  const top = await page
    .locator(".implant-story")
    .evaluate(
      (element) => element.getBoundingClientRect().top + window.scrollY,
    );
  async function transformAt(position) {
    await page.evaluate(
      (y) => window.scrollTo({ top: y, behavior: "instant" }),
      position,
    );
    await page.waitForTimeout(100);
    return page
      .locator(".implant-crown")
      .evaluate((element) => getComputedStyle(element).transform);
  }
  expect(await transformAt(top - 700)).not.toBe(await transformAt(top - 250));
});
