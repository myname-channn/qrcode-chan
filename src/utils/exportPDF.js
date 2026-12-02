
import QRCode from "qrcode";
import { jsPDF } from "jspdf";

export async function exportPDF({
  urlPrefix,
  serials,
  paper = "a4",
  columns = 3,
  qrSize = 35,
}) {
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: paper,
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  const margin = 10;
  const gap = 5;
  const labelHeight = 7;
  const cellHeight = qrSize + labelHeight + 5;

  const usableWidth = pageWidth - margin * 2;
  const cellWidth = (usableWidth - gap * (columns - 1)) / columns;

  const rows = Math.floor(
    (pageHeight - margin * 2) / cellHeight
  );

  if (cellWidth < qrSize) {
    throw new Error(
      "Ukuran QR terlalu besar untuk jumlah kolom yang dipilih."
    );
  }

  if (rows < 1) {
    throw new Error("Ukuran QR terlalu besar untuk halaman.");
  }

  const perPage = columns * rows;

  for (let i = 0; i < serials.length; i++) {
    const pageIndex = Math.floor(i / perPage);
    const position = i % perPage;

    if (i > 0 && position === 0) {
      pdf.addPage();
    }

    const row = Math.floor(position / columns);
    const col = position % columns;

    const x =
      margin +
      col * (cellWidth + gap) +
      (cellWidth - qrSize) / 2;

    const y = margin + row * cellHeight;

    const fullURL = urlPrefix + serials[i];

    const qrImage = await QRCode.toDataURL(fullURL, {
      errorCorrectionLevel: "M",
      margin: 1,
      width: 500,
    });

    pdf.addImage(qrImage, "PNG", x, y, qrSize, qrSize);

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8);
    pdf.text(
      serials[i],
      x + qrSize / 2,
      y + qrSize + 5,
      { align: "center" }
    );
  }

  pdf.save("qr-voucher.pdf");
}
