function field(id, value) {
  if (!/^[\x20-\x7e]+$/.test(value) || value.length > 99) {
    throw new Error("Campo Pix inválido.");
  }
  return `${id}${String(value.length).padStart(2, "0")}${value}`;
}

function crc16(value) {
  let crc = 0xffff;
  for (const character of value) {
    crc ^= character.charCodeAt(0) << 8;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
      crc &= 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

export function createPixPayload({ key, name, city }) {
  if (!key || !name || !city) throw new Error("Dados Pix incompletos.");
  if (name.length > 25 || city.length > 15) {
    throw new Error("Nome ou cidade excedem o limite do QR Code Pix.");
  }
  const account = field("00", "br.gov.bcb.pix") + field("01", key);
  const payload = [
    field("00", "01"),
    field("26", account),
    field("52", "0000"),
    field("53", "986"),
    field("58", "BR"),
    field("59", name),
    field("60", city),
    field("62", field("05", "***")),
    "6304",
  ].join("");
  return payload + crc16(payload);
}
