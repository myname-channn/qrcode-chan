
import { Download, Printer, QrCode } from "lucide-react";

export default function QRPreview({
  items,
  onExport,
  onPrint,
  loading,
  columns,
  qrSize,
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">Preview QR Code</h2>
          <p className="mt-1 text-sm text-slate-500">
            {items.length} QR Code berhasil dibuat
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={onPrint}
            disabled={!items.length || loading}
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold hover:bg-slate-50 disabled:opacity-40"
          >
            <Printer size={16} />
            Cetak
          </button>

          <button
            onClick={onExport}
            disabled={!items.length || loading}
            className="flex items-center gap-2 rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-40"
          >
            <Download size={16} />
            PDF
          </button>
        </div>
      </div>

      {!items.length ? (
        <div className="flex min-h-80 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 text-center">
          <div className="mb-3 rounded-2xl bg-white p-4 shadow-sm">
            <QrCode size={35} className="text-slate-400" />
          </div>
          <p className="font-semibold text-slate-700">
            Belum ada QR Code
          </p>
          <p className="mt-1 text-sm text-slate-400">
            Isi formulir lalu tekan Generate QR.
          </p>
        </div>
      ) : (
        <div
          className="grid gap-3"
          style={{
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          }}
        >
          {items.map((item) => (
            <div
              key={item.sn}
              className="flex min-w-0 flex-col items-center rounded-xl border border-slate-200 p-2"
            >
              <img
                src={item.image}
                alt={`QR ${item.sn}`}
                className="aspect-square w-full max-w-36 object-contain"
              />

              <p className="mt-2 w-full break-all text-center text-xs font-semibold text-slate-700">
                {item.sn}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
