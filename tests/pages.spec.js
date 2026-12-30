import { expect, test } from "@playwright/test";

test("página principal carrega e abre o acesso rápido", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: /cuidar do sorriso/i }),
  ).toBeVisible();
  const [opened] = await Promise.all([
    page.waitForEvent("popup"),
    page.getByRole("link", { name: /acessar contatos rápidos/i }).click(),
  ]);
  await expect(opened).toHaveURL(/\/acesso-rapido$/);
  await expect(
    opened.getByRole("heading", { name: /cuidado para sorrir/i }),
  ).toBeVisible();
});

test("botão de acesso rápido fica disponível no celular", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const link = page.getByRole("link", { name: /acessar contatos rápidos/i });
  await expect(link).toBeVisible();
  const [opened] = await Promise.all([
    page.waitForEvent("popup"),
    link.click(),
  ]);
  await expect(opened).toHaveURL(/\/acesso-rapido$/);
  await expect(
    opened.getByRole("heading", { name: /cuidado para sorrir/i }),
  ).toBeVisible();
});

test("acesso rápido abre diretamente e retorna ao site", async ({ page }) => {
  await page.goto("/acesso-rapido");
  await expect(
    page.getByRole("heading", { name: /cuidado para sorrir/i }),
  ).toBeVisible();
  const [opened] = await Promise.all([
    page.waitForEvent("popup"),
    page.getByRole("link", { name: /conheça nosso site completo/i }).click(),
  ]);
  await expect(
    opened.getByRole("heading", { name: /cuidar do sorriso/i }),
  ).toBeVisible();
});

test("a chave Pix pode ser copiada", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/acesso-rapido");
  await page.getByText("Informações para pagamento via Pix").click();
  await page.getByRole("button", { name: "Copiar chave Pix" }).click();
  await expect(page.locator("#pix-status")).toContainText("Chave copiada");
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("11998301310");
});
