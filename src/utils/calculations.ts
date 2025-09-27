import { CalculationResult, SummaryMetrics, InvestmentStrategy } from '../types';
import { historicalData, corporateActions, partialDripCashYears } from './data';

const INITIAL_SHARE_PRICE = 2.00;

export const calculateInvestmentScenario = (
  initialInvestment: number,
  strategy: InvestmentStrategy
): { results: CalculationResult[]; summary: SummaryMetrics } => {
  const results: CalculationResult[] = [];
  let currentShares = initialInvestment / INITIAL_SHARE_PRICE;
  let totalCash = 0;
  let totalDividendsReceived = 0;

  historicalData.forEach((data, index) => {
    // Apply corporate actions first
    if (corporateActions[data.year as keyof typeof corporateActions]) {
      const action = corporateActions[data.year as keyof typeof corporateActions];
      if (action.type === 'bonus' || action.type === 'split') {
        currentShares += currentShares * action.ratio;
      }
    }

    // Calculate dividend income
    const dividendIncome = currentShares * data.dps;
    totalDividendsReceived += dividendIncome;
    
    let newShares = 0;
    let cashTaken = 0;
    let actionType = '';

    // Strategy-specific logic
    if (strategy === 'full-drip') {
      // All dividends reinvested
      newShares = dividendIncome / data.avgPrice;
      currentShares += newShares;
      actionType = 'reinvested';
    } else if (strategy === 'partial-drip') {
      // Check if this is a cash year
      if (partialDripCashYears.includes(data.year)) {
        cashTaken = dividendIncome;
        totalCash += cashTaken;
        actionType = 'cash';
      } else {
        newShares = dividendIncome / data.avgPrice;
        currentShares += newShares;
        actionType = 'reinvested';
      }
    } else {
      // No DRIP - all dividends as cash
      cashTaken = dividendIncome;
      totalCash += cashTaken;
      actionType = 'cash';
    }

    const portfolioValue = currentShares * data.avgPrice;
    const yieldOnCost = (dividendIncome / initialInvestment) * 100;

    results.push({
      year: data.year,
      sharesHeld: currentShares,
      annualDPS: data.dps,
      totalDividend: dividendIncome,
      avgPrice: data.avgPrice,
      portfolioValue: portfolioValue,
      yieldOnCost: yieldOnCost,
      notes: data.notes,
      newShares: newShares > 0 ? newShares : undefined,
      cashTaken: cashTaken > 0 ? cashTaken : undefined,
      cumulativeCash: totalCash,
      actionType: actionType
    });
  });

  // Calculate summary metrics
  const finalResult = results[results.length - 1];
  const totalReturn = ((finalResult.portfolioValue + totalCash - initialInvestment) / initialInvestment) * 100;
  const years = historicalData.length;
  const cagr = (Math.pow((finalResult.portfolioValue + totalCash) / initialInvestment, 1 / years) - 1) * 100;

  const summary: SummaryMetrics = {
    initialInvestment,
    finalPortfolioValue: finalResult.portfolioValue,
    totalReturn,
    cagr,
    finalShareCount: finalResult.sharesHeld,
    totalDividends: totalDividendsReceived,
    totalCash
  };

  return { results, summary };
};

export const compareStrategies = (
  fullDrip: SummaryMetrics,
  partialDrip: SummaryMetrics,
  noDrip: SummaryMetrics
) => {
  return {
    fullVsNoDrip: {
      valueDifference: fullDrip.finalPortfolioValue - (noDrip.finalPortfolioValue + noDrip.totalCash),
      returnDifference: fullDrip.totalReturn - noDrip.totalReturn,
      cagrDifference: fullDrip.cagr - noDrip.cagr
    },
    fullVsPartial: {
      valueDifference: fullDrip.finalPortfolioValue - (partialDrip.finalPortfolioValue + partialDrip.totalCash),
      returnDifference: fullDrip.totalReturn - partialDrip.totalReturn,
      cagrDifference: fullDrip.cagr - partialDrip.cagr
    },
    partialVsNoDrip: {
      valueDifference: (partialDrip.finalPortfolioValue + partialDrip.totalCash) - (noDrip.finalPortfolioValue + noDrip.totalCash),
      returnDifference: partialDrip.totalReturn - noDrip.totalReturn,
      cagrDifference: partialDrip.cagr - noDrip.cagr
    }
  };
};