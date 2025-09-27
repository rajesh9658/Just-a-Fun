import React from 'react';
import { SummaryMetrics, InvestmentStrategy } from '../types';
import { formatCurrency, formatNumber } from '../utils/data';
import { TrendingUp, Target, Percent, Share, DollarSign, Banknote } from 'lucide-react';

interface SummaryDashboardProps {
  summary: SummaryMetrics;
  strategy: InvestmentStrategy;
}

const SummaryDashboard: React.FC<SummaryDashboardProps> = ({ summary, strategy }) => {
  const getStrategyTitle = (strategy: InvestmentStrategy) => {
    switch (strategy) {
      case 'full-drip': return 'Full DRIP Strategy';
      case 'partial-drip': return 'Partial DRIP Strategy';
      case 'no-drip': return 'No DRIP Strategy';
    }
  };

  const getStrategyColor = (strategy: InvestmentStrategy) => {
    switch (strategy) {
      case 'full-drip': return 'from-green-500 to-emerald-600';
      case 'partial-drip': return 'from-blue-500 to-cyan-600';
      case 'no-drip': return 'from-purple-500 to-pink-600';
    }
  };

  const metrics = [
    {
      icon: DollarSign,
      label: 'Initial Investment',
      value: formatCurrency(summary.initialInvestment),
      color: 'text-gray-600'
    },
    {
      icon: TrendingUp,
      label: 'Final Portfolio Value',
      value: formatCurrency(summary.finalPortfolioValue),
      color: 'text-green-600'
    },
    {
      icon: Target,
      label: 'Total Return',
      value: `${formatNumber(summary.totalReturn)}%`,
      color: summary.totalReturn > 0 ? 'text-green-600' : 'text-red-600'
    },
    {
      icon: Percent,
      label: 'CAGR',
      value: `${formatNumber(summary.cagr)}%`,
      color: 'text-blue-600'
    },
    {
      icon: Share,
      label: 'Final Share Count',
      value: formatNumber(summary.finalShareCount, 0),
      color: 'text-purple-600'
    },
    {
      icon: Banknote,
      label: strategy === 'full-drip' ? 'Total Dividends Reinvested' : 'Total Cash Dividends',
      value: strategy === 'full-drip' ? formatCurrency(summary.totalDividends) : formatCurrency(summary.totalCash),
      color: 'text-orange-600'
    }
  ];

  const totalValue = summary.finalPortfolioValue + summary.totalCash;

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-xl border border-white/20">
      <div className="flex items-center gap-3 mb-6">
        <div className={`p-3 bg-gradient-to-r ${getStrategyColor(strategy)} rounded-xl`}>
          <TrendingUp className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{getStrategyTitle(strategy)}</h2>
          <p className="text-gray-600">Investment performance summary (Feb 2002 - Mar 2024)</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <div
              key={index}
              className="bg-white/20 rounded-xl p-6 border border-white/30 hover:bg-white/30 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-3">
                <Icon className={`h-5 w-5 ${metric.color}`} />
                <span className="text-sm font-medium text-gray-600">{metric.label}</span>
              </div>
              <p className={`text-2xl font-bold ${metric.color}`}>{metric.value}</p>
            </div>
          );
        })}
      </div>

      {strategy !== 'full-drip' && (
        <div className="mt-6 p-6 bg-gradient-to-r from-blue-50/50 to-purple-50/50 rounded-xl border border-blue-200/50">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-800">Total Investment Value</h3>
              <p className="text-sm text-gray-600">Portfolio Value + Cash Dividends</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-blue-600">{formatCurrency(totalValue)}</p>
              <p className="text-sm text-gray-600">
                Combined Worth: {formatNumber(((totalValue - summary.initialInvestment) / summary.initialInvestment) * 100)}% gain
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SummaryDashboard;