"use client";

import { useState } from "react";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { Holding } from "@/types/portfolio";

type SortKey =
  | "tradingsymbol"
  | "account_id"
  | "quantity"
  | "average_price"
  | "invested"
  | "exchange"
  | "pnl"
  | "last_price"
  | "synced_at";

export default function HoldingsTable({ holdings }: { holdings: Holding[] }) {
  const [sortKey, setSortKey] = useState<SortKey>("tradingsymbol");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const sorted = [...holdings].sort((a, b) => {
    let valA: string | number;
    let valB: string | number;

    if (sortKey === "invested") {
      valA = Number(a.quantity) * Number(a.average_price);
      valB = Number(b.quantity) * Number(b.average_price);
    } else if (sortKey === "tradingsymbol" || sortKey === "exchange" || sortKey === "synced_at") {
      valA = String(a[sortKey]).toLowerCase();
      valB = String(b[sortKey]).toLowerCase();
    } else {
      valA = Number(a[sortKey]);
      valB = Number(b[sortKey]);
    }

    if (valA < valB) return sortDir === "asc" ? -1 : 1;
    if (valA > valB) return sortDir === "asc" ? 1 : -1;
    return 0;
  });

  const totalQty = sorted.reduce((acc, h) => acc + Number(h.quantity), 0);
  const totalInvested = sorted.reduce((acc, h) => acc + Number(h.quantity) * Number(h.average_price), 0);
  const totalProfit = sorted.reduce((acc, h) => acc + Number(h.pnl), 0);

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ArrowUpDown className="ml-1 inline h-3 w-3 text-gray-400" />;
    return sortDir === "asc" ? (
      <ArrowUp className="ml-1 inline h-3 w-3 text-blue-600" />
    ) : (
      <ArrowDown className="ml-1 inline h-3 w-3 text-blue-600" />
    );
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-gray-200 px-4 py-3">
        <h2 className="font-semibold text-gray-800">Holdings ({sorted.length})</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-xs uppercase text-gray-600 select-none">
            <tr>
              <th className="px-3 py-3">SNo</th>
              <th onClick={() => handleSort("tradingsymbol")} className="cursor-pointer px-3 py-3 hover:bg-gray-100">
                Name <SortIcon col="tradingsymbol" />
              </th>
              <th onClick={() => handleSort("account_id")} className="cursor-pointer px-3 py-3 hover:bg-gray-100">
                Acc <SortIcon col="account_id" />
              </th>
              <th onClick={() => handleSort("quantity")} className="cursor-pointer px-3 py-3 text-right hover:bg-gray-100">
                Qty <SortIcon col="quantity" />
              </th>
              <th onClick={() => handleSort("average_price")} className="cursor-pointer px-3 py-3 text-right hover:bg-gray-100">
                Avg <SortIcon col="average_price" />
              </th>
              <th onClick={() => handleSort("invested")} className="cursor-pointer px-3 py-3 text-right hover:bg-gray-100">
                Qty × Avg <SortIcon col="invested" />
              </th>
              <th onClick={() => handleSort("exchange")} className="cursor-pointer px-3 py-3 hover:bg-gray-100">
                Where <SortIcon col="exchange" />
              </th>
              <th onClick={() => handleSort("pnl")} className="cursor-pointer px-3 py-3 text-right hover:bg-gray-100">
                Profit <SortIcon col="pnl" />
              </th>
              <th onClick={() => handleSort("last_price")} className="cursor-pointer px-3 py-3 text-right hover:bg-gray-100">
                LTP <SortIcon col="last_price" />
              </th>
              <th onClick={() => handleSort("synced_at")} className="cursor-pointer px-3 py-3 hover:bg-gray-100">
                Date <SortIcon col="synced_at" />
              </th>
              <th onClick={() => handleSort("synced_at")} className="cursor-pointer px-3 py-3 hover:bg-gray-100">
                Time <SortIcon col="synced_at" />
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-900">
            {sorted.length === 0 ? (
              <tr>
                <td colSpan={11} className="px-4 py-8 text-center text-gray-500">
                  No holdings found.
                </td>
              </tr>
            ) : (
              sorted.map((h, idx) => {
                const invested = Number(h.quantity) * Number(h.average_price);
                const profitPct = invested > 0 ? (Number(h.pnl) / invested) * 100 : 0;
                const dayPct = Number(h.day_change_percentage ?? 0);
                const isProfit = Number(h.pnl) >= 0;
                const isDayUp = dayPct >= 0;
                const dt = new Date(h.synced_at);
                const dateStr = dt.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
                const timeStr = dt.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false });

                return (
                  <tr key={`${h.account_id}-${h.tradingsymbol}-${h.exchange}`} className="hover:bg-gray-50">
                    <td className="px-3 py-2.5 text-gray-500">{idx + 1}</td>
                    <td className="px-3 py-2.5 font-semibold text-gray-900">{h.tradingsymbol}</td>
                    <td className="px-3 py-2.5">
                      <span
                        className={`rounded px-1.5 py-0.5 text-xs font-medium ${
                          h.account_id === 1 ? "bg-blue-50 text-blue-700" : "bg-indigo-50 text-indigo-700"
                        }`}
                      >
                        A{h.account_id}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-right">{h.quantity}</td>
                    <td className="px-3 py-2.5 text-right">{Number(h.average_price).toFixed(2)}</td>
                    <td className="px-3 py-2.5 text-right font-medium">{invested.toFixed(2)}</td>
                    <td className="px-3 py-2.5 text-gray-600">{h.exchange}</td>
                    <td className={`px-3 py-2.5 text-right font-medium whitespace-nowrap ${isProfit ? "text-green-600" : "text-red-600"}`}>
                      {isProfit ? "+" : ""}
                      {Number(h.pnl).toFixed(2)}{" "}
                      <span className="text-xs">
                        ({isProfit ? "+" : ""}
                        {profitPct.toFixed(2)}%)
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-right whitespace-nowrap">
                      {Number(h.last_price).toFixed(2)}{" "}
                      <span className={`text-xs ${isDayUp ? "text-green-600" : "text-red-600"}`}>
                        ({isDayUp ? "+" : ""}
                        {dayPct.toFixed(2)}%)
                      </span>
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap text-gray-500">{dateStr}</td>
                    <td className="px-3 py-2.5 whitespace-nowrap text-gray-500">{timeStr}</td>
                  </tr>
                );
              })
            )}
          </tbody>
          {sorted.length > 0 && (
            <tfoot className="bg-gray-50 font-bold text-gray-900">
              <tr>
                <td className="px-3 py-3" colSpan={3}>
                  TOTAL
                </td>
                <td className="px-3 py-3 text-right">{totalQty}</td>
                <td className="px-3 py-3"></td>
                <td className="px-3 py-3 text-right">{totalInvested.toFixed(2)}</td>
                <td className="px-3 py-3"></td>
                <td className={`px-3 py-3 text-right ${totalProfit >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {totalProfit >= 0 ? "+" : ""}
                  {totalProfit.toFixed(2)}
                </td>
                <td className="px-3 py-3" colSpan={3}></td>
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
}