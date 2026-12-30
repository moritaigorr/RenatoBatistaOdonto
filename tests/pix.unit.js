import assert from "node:assert/strict";
import test from "node:test";
import { createPixPayload } from "../src/lib/pix.js";

test("reproduz o exemplo de QR estático do Banco Central", () => {
  const payload = createPixPayload({
    key: "123e4567-e12b-12d1-a456-426655440000",
    name: "Fulano de Tal",
    city: "BRASILIA",
  });
  assert.equal(
    payload,
    "00020126580014br.gov.bcb.pix0136123e4567-e12b-12d1-a456-4266554400005204000053039865802BR5913Fulano de Tal6008BRASILIA62070503***63041D3D",
  );
});

test("não gera código sem os dados do recebedor", () => {
  assert.throws(() => createPixPayload({ key: "123", name: "", city: "" }));
});
