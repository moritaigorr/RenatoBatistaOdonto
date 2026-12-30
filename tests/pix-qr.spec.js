import { expect, test } from "@playwright/test";
import jsQR from "jsqr";
import { PNG } from "pngjs";
import { createPixPayload } from "../src/lib/pix.js";

const expected = createPixPayload({
  key: "+5511998301310",
  name: "RENATO BATISTA DA SILVA",
  city: "SOROCABA",
});

for (const path of ["/", "/acesso-rapido"]) {
  test(`QR Code Pix pode ser lido em ${path}`, async ({ page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto(path);
    await page.getByText("Informações para pagamento via Pix").click();
    const qr = page.getByRole("img", { name: "QR Code Pix para pagamento" });
    await expect(qr).toBeVisible();
    const image = PNG.sync.read(await qr.screenshot());
    const decoded = jsQR(
      new Uint8ClampedArray(image.data),
      image.width,
      image.height,
    );
    expect(decoded?.data).toBe(expected);
    await page.getByRole("button", { name: "Copiar código Pix" }).click();
    await expect(page.locator(".pix-qr [role=status]")).toHaveText(
      "Código Pix copiado.",
    );
    await expect
      .poll(() => page.evaluate(() => navigator.clipboard.readText()))
      .toBe(expected);
  });
}
