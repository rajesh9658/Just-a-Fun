import React from 'react';
import { SummaryMetrics } from '../types';
import { formatCurrency, formatNumber } from '../utils/data';
import { TrendingUp, ArrowUp, ArrowDown, Equal } from 'lucide-react';

interface StrategyComparisonProps {
  fullDrip: SummaryMetrics;
  partialDrip: SummaryMetrics;
  noDrip: SummaryMetrics;
}

const StrategyComparison: React.FC<StrategyComparisonProps> = ({
  fullDrip,
  partialDrip,
  noDrip
}) => {
  const getDifferenceIcon = (value: number) => {
    if (value > 0) return <ArrowUp className="h-4 w-4 text-green-600" />;
    if (value < 0) return <ArrowDown className="h-4 w-4 text-red-600" />;
    return <Equal className="h-4 w-4 text-gray-600" />;
  };

  const getDifferenceColor = (value: number) => {
    if (value > 0) return 'text-green-600';
    if (value < 0) return 'text-red-600';
    return 'text-gray-600';
  };

  const fullDripTotal = fullDrip.finalPortfolioValue;
  const partialDripTotal = partialDrip.finalPortfolioValue + partialDrip.totalCash;
  const noDripTotal = noDrip.finalPortfolioValue + noDrip.totalCash;

  const comparisons = [
    {
      title: 'Full DRIP vs No DRIP',
      subtitle: 'Impact of complete dividend reinvestment',
      difference: fullDripTotal - noDripTotal,
      returnDiff: fullDrip.totalReturn - noDrip.totalReturn,
      cagrDiff: fullDrip.cagr - noDrip.cagr,
      color: 'from-green-500 to-emerald-600'
    },
    {
      title: 'Full DRIP vs Partial DRIP',
      subtitle: 'Cost of taking some cash dividends',
      difference: fullDripTotal - partialDripTotal,
      returnDiff: fullDrip.totalReturn - partialDrip.totalReturn,
      cagrDiff: fullDrip.cagr - partialDrip.cagr,
      color: 'from-blue-500 to-cyan-600'
    },
    {
      title: 'Partial DRIP vs No DRIP',
      subtitle: 'Value of selective reinvestment',
      difference: partialDripTotal - noDripTotal,
      returnDiff: partialDrip.totalReturn - noDrip.totalReturn,
      cagrDiff: partialDrip.cagr - noDrip.cagr,
      color: 'from-purple-500 to-pink-600'
    }
  ];

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-xl border border-white/20">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl">
          <TrendingUp className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Strategy Comparison</h2>
          <p className="text-gray-600">Side-by-side analysis of investment outcomes</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          { name: 'Full DRIP', metrics: fullDrip, value: fullDripTotal, color: 'from-green-500 to-emerald-600' },
          { name: 'Partial DRIP', metrics: partialDrip, value: partialDripTotal, color: 'from-blue-500 to-cyan-600' },
          { name: 'No DRIP', metrics: noDrip, value: noDripTotal, color: 'from-purple-500 to-pink-600' }
        ].map((strategy) => (
          <div key={strategy.name} className="bg-white/20 rounded-xl p-6 border border-white/30">
            <div className={`inline-flex px-3 py-1 rounded-full bg-gradient-to-r ${strategy.color} text-white text-sm font-semibold mb-4`}>
              {strategy.name}
            </div>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-600">Total Value</p>
                <p className="text-xl font-bold text-gray-800">{formatCurrency(strategy.value)}</p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Total Return</p>
                  <p className="font-semibold text-green-600">{formatNumber(strategy.metrics.totalReturn)}%</p>
                </div>
                <div>
                  <p className="text-gray-600">CAGR</p>
                  <p className="font-semibold text-blue-600">{formatNumber(strategy.metrics.cagr)}%</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Comparison Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {comparisons.map((comp, index) => (
          <div key={index} className="bg-white/20 rounded-xl p-6 border border-white/30">
            <div className={`inline-flex px-3 py-1 rounded-full bg-gradient-to-r ${comp.color} text-white text-xs font-semibold mb-3`}>
              COMPARISON {index + 1}
            </div>
            
            <h3 className="text-lg font-bold text-gray-800 mb-1">{comp.title}</h3>
            <p className="text-sm text-gray-600 mb-4">{comp.subtitle}</p>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-white/30 rounded-lg">
                <div className="flex items-center gap-2">
                  {getDifferenceIcon(comp.difference)}
                  <span className="text-sm font-medium text-gray-700">Value Difference</span>
                </div>
                <span className={`font-bold ${getDifferenceColor(comp.difference)}`}>
                  {comp.difference >= 0 ? '+' : ''}{formatCurrency(comp.difference)}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="text-center p-2 bg-white/20 rounded-lg">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    {getDifferenceIcon(comp.returnDiff)}
                    <span className="text-xs text-gray-600">Return</span>
                  </div>
                  <span className={`font-semibold ${getDifferenceColor(comp.returnDiff)}`}>
                    {comp.returnDiff >= 0 ? '+' : ''}{formatNumber(comp.returnDiff)}%
                  </span>
                </div>
                
                <div className="text-center p-2 bg-white/20 rounded-lg">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    {getDifferenceIcon(comp.cagrDiff)}
                    <span className="text-xs text-gray-600">CAGR</span>
                  </div>
                  <span className={`font-semibold ${getDifferenceColor(comp.cagrDiff)}`}>
                    {comp.cagrDiff >= 0 ? '+' : ''}{formatNumber(comp.cagrDiff)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Key Insights */}
      <div className="mt-8 p-6 bg-gradient-to-r from-blue-50/50 to-indigo-50/50 rounded-xl border border-blue-200/50">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Key Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">🚀 Best Strategy</h4>
            <p className="text-gray-600">
              Full DRIP consistently outperforms by maximizing compound growth through complete dividend reinvestment.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-700 mb-2">💰 Cash vs Growth Trade-off</h4>
            <p className="text-gray-600">
              Taking cash dividends provides liquidity but significantly reduces long-term wealth accumulation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StrategyComparison;