import dummyHoldings from "@/data/dummyHoldings.json";
import { Holding } from "@/types/portfolio";
import PortfolioDashboard from "./components/PortfolioDashboard";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <PortfolioDashboard holdings={dummyHoldings as Holding[]} />
    </main>
  );
}