
import { QrCode, Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-slate-900 p-2 text-white">
            <QrCode size={22} />
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-tight">
              QR Code
            </h1>
            <p className="text-xs text-slate-500">
              Automatic Generator by Chan
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600 sm:flex">
          <Sparkles size={14} />
          QR Generator
        </div>
      </div>
    </nav>
  );
}
