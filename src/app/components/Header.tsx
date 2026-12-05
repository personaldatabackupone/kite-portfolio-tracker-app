"use client";

import { RefreshCw } from "lucide-react";
import { Holding } from "@/types/portfolio";
import ExportCsvButton from "./ExportCsvButton";

export default function Header({
  holdings,
  onSync,
}: {
  holdings: Holding[];
  onSync: (account: 1 | 2) => void;
}) {
  return (
    <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Kite Portfolio Tracker</h1>
        <p className="text-sm text-gray-500">Unified BSE / NSE Holdings</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => onSync(1)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          <RefreshCw className="h-4 w-4" />
          Sync Acc 1
        </button>
        <button
          onClick={() => onSync(2)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          <RefreshCw className="h-4 w-4" />
          Sync Acc 2
        </button>
        <ExportCsvButton holdings={holdings} />
      </div>
    </header>
  );
}