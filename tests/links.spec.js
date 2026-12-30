import { expect, test } from "@playwright/test";

for (const path of ["/", "/acesso-rapido"]) {
  test(`links de navegação abrem em outra aba em ${path}`, async ({ page }) => {
    await page.goto(path);
    const links = await page.locator("a").evaluateAll((elements) =>
      elements.map((link) => ({
        href: link.getAttribute("href"),
        download: link.hasAttribute("download"),
        target: link.getAttribute("target"),
        rel: link.getAttribute("rel"),
      })),
    );
    for (const link of links) {
      if (link.download || /^(tel:|mailto:)/.test(link.href)) {
        expect(link.target).toBeNull();
      } else {
        expect(link.target, link.href).toBe("_blank");
        expect(link.rel, link.href).toContain("noopener");
        expect(link.rel, link.href).toContain("noreferrer");
      }
    }
  });
}
