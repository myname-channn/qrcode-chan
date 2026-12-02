
import { WandSparkles, RotateCcw } from "lucide-react";

export default function GeneratorForm({
  urlPrefix,
  setUrlPrefix,
  startSN,
  setStartSN,
  quantity,
  setQuantity,
  paper,
  setPaper,
  columns,
  setColumns,
  qrSize,
  setQrSize,
  onGenerate,
  onReset,
  loading,
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-lg font-bold">Pengaturan Generator</h2>
        <p className="mt-1 text-sm text-slate-500">
          Masukkan URL dan nomor seri voucher.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-semibold">
            URL Dasar Voucher
          </label>
          <input
            type="text"
            value={urlPrefix}
            onChange={(e) => setUrlPrefix(e.target.value)}
            placeholder="https://domain.com/halaman/?sn="
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-slate-500"
          />
          <p className="mt-1 text-xs text-slate-400">
            Akhiri URL dengan parameter sn=
          </p>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            SN Awal
          </label>
          <input
            type="text"
            inputMode="numeric"
            value={startSN}
            onChange={(e) =>
              setStartSN(e.target.value.replace(/\D/g, ""))
            }
            placeholder="400102803434795"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-slate-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Jumlah Voucher
          </label>
          <input
            type="number"
            min="1"
            max="5000"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            placeholder="100"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-slate-500"
          />
          <p className="mt-1 text-xs text-slate-400">
            Maksimal 5.000 voucher dalam satu proses.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Ukuran Kertas
            </label>
            <select
              value={paper}
              onChange={(e) => setPaper(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none"
            >
              <option value="a4">A4</option>
              <option value="a5">A5</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">
              Jumlah Kolom
            </label>
            <select
              value={columns}
              onChange={(e) => setColumns(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none"
            >
              {[2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n} Kolom
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Ukuran QR Code
          </label>
          <select
            value={qrSize}
            onChange={(e) => setQrSize(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none"
          >
            {[20, 25, 30, 35, 40, 45, 50].map((n) => (
              <option key={n} value={n}>
                {n} mm
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            onClick={onReset}
            type="button"
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold transition hover:bg-slate-50"
          >
            <RotateCcw size={16} />
            Reset
          </button>

          <button
            onClick={onGenerate}
            disabled={loading}
            type="button"
            className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <WandSparkles size={17} />
            {loading ? "Memproses..." : "Generate QR"}
          </button>
        </div>
      </div>
    </section>
  );
}
