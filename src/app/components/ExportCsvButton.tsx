"use client";

import { Download } from "lucide-react";
import { Holding } from "@/types/portfolio";

export default function ExportCsvButton({ holdings }: { holdings: Holding[] }) {
  const handleExport = () => {
    if (holdings.length === 0) return;

    const headers = ["SNo", "Account", "Name", "Qty", "Avg", "Qty x Avg", "Where", "Profit", "LTP", "Date", "Time"];
    const rows = holdings.map((h, i) => {
      const dt = new Date(h.synced_at);
      const date = dt.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
      const time = dt.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false });
      return [
        i + 1,
        `Acc ${h.account_id}`,
        h.tradingsymbol,
        h.quantity,
        h.average_price.toFixed(2),
        (h.quantity * h.average_price).toFixed(2),
        h.exchange,
        h.pnl.toFixed(2),
        h.last_price.toFixed(2),
        date,
        time,
      ].join(",");
    });

    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kite-portfolio-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={handleExport}
      disabled={holdings.length === 0}
      className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
    >
      <Download className="h-4 w-4" />
      CSV
    </button>
  );
}