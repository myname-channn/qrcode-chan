
import { useState } from "react";
import QRCode from "qrcode";

import Navbar from "./components/Navbar";
import GeneratorForm from "./components/GeneratorForm";
import QRPreview from "./components/QRPreview";

import { generateSerial } from "./utils/generateSerial";
import { exportPDF } from "./utils/exportPDF";

function App() {
  const [urlPrefix, setUrlPrefix] = useState("");
  const [startSN, setStartSN] = useState("");
  const [quantity, setQuantity] = useState("10");

  const [paper, setPaper] = useState("a4");
  const [columns, setColumns] = useState(3);
  const [qrSize, setQrSize] = useState(35);

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleGenerate() {
    try {
      setError("");
      setLoading(true);

      if (!urlPrefix.trim() || !startSN.trim() || !quantity) {
        throw new Error("Semua kolom wajib diisi.");
      }

      if (!urlPrefix.trim().endsWith("sn=")) {
        throw new Error("URL harus diakhiri dengan parameter sn=.");
      }

      const parsedURL = new URL(urlPrefix.trim() + startSN.trim());

      if (!["http:", "https:"].includes(parsedURL.protocol)) {
        throw new Error("URL harus menggunakan HTTP atau HTTPS.");
      }

      const serials = generateSerial(startSN, quantity);

      const generatedItems = await Promise.all(
        serials.map(async (sn) => {
          const fullURL = urlPrefix.trim() + sn;

          const image = await QRCode.toDataURL(fullURL, {
            errorCorrectionLevel: "M",
            margin: 2,
            width: 300,
          });

          return {
            sn,
            url: fullURL,
            image,
          };
        })
      );

      setItems(generatedItems);
    } catch (err) {
      setError(err.message || "Terjadi kesalahan saat membuat QR Code.");
      setItems([]);
    } finally {
      setLoading(false);
    }
  }

  async function handleExport() {
    try {
      setError("");
      setLoading(true);

      await exportPDF({
        urlPrefix: urlPrefix.trim(),
        serials: items.map((item) => item.sn),
        paper,
        columns,
        qrSize,
      });
    } catch (err) {
      setError(err.message || "Gagal membuat PDF.");
    } finally {
      setLoading(false);
    }
  }

  function handlePrint() {
    if (!items.length) return;

    window.print();
  }

  function handleReset() {
    setUrlPrefix("");
    setStartSN("");
    setQuantity("10");
    setItems([]);
    setError("");
    setPaper("a4");
    setColumns(3);
    setQrSize(35);
  }

  return (
    <div className="min-h-screen">
      <div className="no-print">
        <Navbar />
      </div>

      <main className="mx-auto max-w-7xl px-5 py-8">
        <div className="no-print mb-8">
          <p className="text-sm font-semibold text-slate-500">
            VOUCHER MANAGEMENT TOOL
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            QR Code Generator
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-500">
            Buat QR Code voucher secara otomatis berdasarkan
            nomor seri berurutan dan cetak semuanya dalam satu PDF.
          </p>
        </div>

        {error && (
          <div className="no-print mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="no-print grid grid-cols-1 gap-6 lg:grid-cols-[380px_1fr]">
          <GeneratorForm
            urlPrefix={urlPrefix}
            setUrlPrefix={setUrlPrefix}
            startSN={startSN}
            setStartSN={setStartSN}
            quantity={quantity}
            setQuantity={setQuantity}
            paper={paper}
            setPaper={setPaper}
            columns={columns}
            setColumns={setColumns}
            qrSize={qrSize}
            setQrSize={setQrSize}
            onGenerate={handleGenerate}
            onReset={handleReset}
            loading={loading}
          />

          <QRPreview
            items={items}
            onExport={handleExport}
            onPrint={handlePrint}
            loading={loading}
            columns={columns}
            qrSize={qrSize}
          />
        </div>

        {items.length > 0 && (
          <section className="print-only hidden">
            <div
              className="print-grid"
              style={{
                gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
              }}
            >
              {items.map((item) => (
                <div key={item.sn} className="print-item">
                  <img src={item.image} alt={`QR ${item.sn}`} />
                  <p>{item.sn}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <footer className="no-print mt-10 border-t border-slate-200 py-5 text-center text-xs text-slate-400">
          QR Voucher Generator · Automatic Serial Number
        </footer>
      </main>
    </div>
  );
}

export default App;
