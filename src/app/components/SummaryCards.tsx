"use client";

import { PortfolioSummary } from "@/types/portfolio";

const formatINR = (val: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(val);

export default function SummaryCards({ summary }: { summary: PortfolioSummary }) {
  const isProfit = summary.totalProfit >= 0;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <p className="text-xs font-medium uppercase text-gray-500">Total Invested (Qty × Avg)</p>
        <p className="mt-1 text-2xl font-bold text-gray-900">{formatINR(summary.totalInvested)}</p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <p className="text-xs font-medium uppercase text-gray-500">Current Value</p>
        <p className="mt-1 text-2xl font-bold text-gray-900">{formatINR(summary.totalCurrentValue)}</p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <p className="text-xs font-medium uppercase text-gray-500">Total Profit / Loss</p>
        <p className={`mt-1 text-2xl font-bold ${isProfit ? "text-green-600" : "text-red-600"}`}>
          {isProfit ? "+" : ""}
          {formatINR(summary.totalProfit)}
        </p>
      </div>
    </div>
  );
}