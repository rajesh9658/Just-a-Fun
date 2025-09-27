export interface HistoricalDataPoint {
  year: string;
  dps: number;
  avgPrice: number;
  notes: string;
}

export interface CalculationResult {
  year: string;
  sharesHeld: number;
  annualDPS: number;
  totalDividend: number;
  avgPrice: number;
  portfolioValue: number;
  yieldOnCost: number;
  notes: string;
  newShares?: number;
  cashTaken?: number;
  cumulativeCash?: number;
  actionType?: string;
}

export interface SummaryMetrics {
  initialInvestment: number;
  finalPortfolioValue: number;
  totalReturn: number;
  cagr: number;
  finalShareCount: number;
  totalDividends: number;
  totalCash: number;
}

export type InvestmentStrategy = 'full-drip' | 'partial-drip' | 'no-drip';