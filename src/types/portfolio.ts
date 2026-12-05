export type AccountId = 1 | 2;

export interface Holding {
  id?: string;
  account_id: AccountId;
  tradingsymbol: string;
  exchange: string;
  quantity: number;
  average_price: number;
  last_price: number;
  pnl: number;
  day_change_percentage?: number;
  synced_at: string;
}

export interface PortfolioSummary {
  totalQty: number;
  totalInvested: number;
  totalCurrentValue: number;
  totalProfit: number;
  lastSyncedAt: string | null;
}