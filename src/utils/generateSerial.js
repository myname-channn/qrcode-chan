
export function generateSerial(startSN, quantity) {
  const serial = startSN.trim();
  const count = Number(quantity);

  if (!/^\d+$/.test(serial)) {
    throw new Error("SN awal harus berupa angka.");
  }

  if (!Number.isSafeInteger(count) || count < 1 || count > 5000) {
    throw new Error("Jumlah voucher harus antara 1 sampai 5000.");
  }

  const start = BigInt(serial);
  const width = serial.length;

  return Array.from({ length: count }, (_, index) => {
    return (start + BigInt(index))
      .toString()
      .padStart(width, "0");
  });
}
