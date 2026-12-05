"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Holding, PortfolioSummary } from "@/types/portfolio";
import Header from "./Header";
import SummaryCards from "./SummaryCards";
import HoldingsTable from "./HoldingsTable";

export default function PortfolioDashboard({ holdings: initialHoldings }: { holdings: Holding[] }) {
  const [holdings, setHoldings] = useState<Holding[]>(initialHoldings);
  const [filter, setFilter] = useState<"all" | 1 | 2>("all");
  const [search, setSearch] = useState("");
  const [syncing, setSyncing] = useState(false);

  const simulateSync = (targetAccount?: 1 | 2) => {
    setSyncing(true);
    setTimeout(() => {
      const now = new Date().toISOString();
      setHoldings((prev) =>
        prev.map((h) =>
          !targetAccount || h.account_id === targetAccount ? { ...h, synced_at: now } : h
        )
      );
      setSyncing(false);
    }, 500);
  };

  const handleFilterClick = (tab: "all" | 1 | 2) => {
    setFilter(tab);
    simulateSync(tab === "all" ? undefined : tab);
  };

  const accountFiltered = filter === "all" ? holdings : holdings.filter((h) => h.account_id === filter);

  const summary: PortfolioSummary = accountFiltered.reduce(
    (acc, h) => {
      const qty = Number(h.quantity);
      const avg = Number(h.average_price);
      const pnl = Number(h.pnl);
      const invested = qty * avg;

      return {
        totalQty: acc.totalQty + qty,
        totalInvested: acc.totalInvested + invested,
        totalCurrentValue: acc.totalCurrentValue + invested + pnl,
        totalProfit: acc.totalProfit + pnl,
        lastSyncedAt: acc.lastSyncedAt ?? h.synced_at,
      };
    },
    {
      totalQty: 0,
      totalInvested: 0,
      totalCurrentValue: 0,
      totalProfit: 0,
      lastSyncedAt: null as string | null,
    }
  );

  const searchFiltered = search.trim()
    ? accountFiltered.filter((h) => h.tradingsymbol.toLowerCase().includes(search.trim().toLowerCase()))
    : accountFiltered;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <Header holdings={searchFiltered} onSync={simulateSync} />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs text-gray-500">
          {syncing && <span className="font-medium text-blue-600">Syncing latest data...</span>}
        </div>

        <div className="inline-flex gap-1 rounded-lg bg-gray-200/80 p-1 text-xs font-medium">
          {(["all", 1, 2] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => handleFilterClick(tab)}
              className={`rounded-md px-3 py-1.5 capitalize transition ${
                filter === tab ? "bg-white text-gray-900 shadow-sm" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {tab === "all" ? "All" : `Acc ${tab}`}
            </button>
          ))}
        </div>
      </div>

      <SummaryCards summary={summary} />

      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search share by name (e.g. RELIANCE, TITAN, GOLDBEES)..."
          className="w-full rounded-xl border border-gray-200 bg-white py-2.5 pl-9 pr-4 text-sm text-gray-900 shadow-sm placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      <HoldingsTable holdings={searchFiltered} />
    </div>
  );
}