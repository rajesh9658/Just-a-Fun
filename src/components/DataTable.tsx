import React from 'react';
import { CalculationResult, InvestmentStrategy } from '../types';
import { formatCurrency, formatNumber, corporateActions, partialDripCashYears } from '../utils/data';

interface DataTableProps {
  results: CalculationResult[];
  strategy: InvestmentStrategy;
}

const DataTable: React.FC<DataTableProps> = ({ results, strategy }) => {
  const getRowClassName = (result: CalculationResult) => {
    const baseClass = "hover:bg-blue-50/50 transition-colors duration-200";
    
    if (result.notes && result.notes.toLowerCase().includes('applied')) {
      return `${baseClass} bg-gradient-to-r from-yellow-50/80 to-orange-50/80 border-l-4 border-orange-400`;
    }
    
    if (strategy === 'partial-drip' && partialDripCashYears.includes(result.year)) {
      return `${baseClass} bg-gradient-to-r from-green-50/80 to-emerald-50/80 border-l-4 border-green-400`;
    }
    
    return `${baseClass} ${results.indexOf(result) % 2 === 0 ? 'bg-white/30' : 'bg-white/10'}`;
  };

  const getActionColumn = (result: CalculationResult) => {
    if (strategy === 'full-drip') {
      return result.newShares ? (
        <span className="text-green-600 font-semibold">
          +{formatNumber(result.newShares, 0)} shares
        </span>
      ) : (
        <span className="text-gray-400">-</span>
      );
    }
    
    if (strategy === 'partial-drip') {
      if (result.cashTaken && result.cashTaken > 0) {
        return (
          <span className="text-blue-600 font-semibold">
            Cash: {formatCurrency(result.cashTaken)}
          </span>
        );
      } else if (result.newShares && result.newShares > 0) {
        return (
          <span className="text-green-600 font-semibold">
            +{formatNumber(result.newShares, 0)} shares
          </span>
        );
      }
    }
    
    if (strategy === 'no-drip') {
      return (
        <div className="text-right">
          <div className="text-orange-600 font-semibold">
            {formatCurrency(result.cumulativeCash || 0)}
          </div>
          <div className="text-xs text-gray-500">Cumulative</div>
        </div>
      );
    }
    
    return <span className="text-gray-400">-</span>;
  };

  const getActionColumnHeader = () => {
    switch (strategy) {
      case 'full-drip': return 'New Shares (DRIP)';
      case 'partial-drip': return 'Action';
      case 'no-drip': return 'Cumulative Cash';
      default: return 'Action';
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 overflow-hidden">
      <div className="p-6 border-b border-white/20">
        <h2 className="text-2xl font-bold text-gray-800">Year-by-Year Analysis</h2>
        <p className="text-gray-600 mt-2">Detailed breakdown of investment performance with corporate actions</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-white/20">
            <tr>
              <th className="px-4 py-4 text-left text-sm font-bold text-gray-700">Year</th>
              <th className="px-4 py-4 text-right text-sm font-bold text-gray-700">Shares Held</th>
              <th className="px-4 py-4 text-right text-sm font-bold text-gray-700">Annual DPS</th>
              <th className="px-4 py-4 text-right text-sm font-bold text-gray-700">Total Dividend</th>
              <th className="px-4 py-4 text-right text-sm font-bold text-gray-700">Avg Price</th>
              <th className="px-4 py-4 text-right text-sm font-bold text-gray-700">Portfolio Value</th>
              <th className="px-4 py-4 text-right text-sm font-bold text-gray-700">{getActionColumnHeader()}</th>
              <th className="px-4 py-4 text-right text-sm font-bold text-gray-700">Yield on Cost</th>
              <th className="px-4 py-4 text-left text-sm font-bold text-gray-700">Notes</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result, index) => (
              <tr key={result.year} className={getRowClassName(result)}>
                <td className="px-4 py-4 font-semibold text-gray-800">{result.year}</td>
                <td className="px-4 py-4 text-right font-mono text-gray-700">
                  {formatNumber(result.sharesHeld, 0)}
                </td>
                <td className="px-4 py-4 text-right font-mono text-gray-700">
                  ₹{formatNumber(result.annualDPS)}
                </td>
                <td className="px-4 py-4 text-right font-semibold text-blue-600">
                  {formatCurrency(result.totalDividend)}
                </td>
                <td className="px-4 py-4 text-right font-mono text-gray-700">
                  ₹{formatNumber(result.avgPrice)}
                </td>
                <td className="px-4 py-4 text-right font-bold text-green-600">
                  {formatCurrency(result.portfolioValue)}
                </td>
                <td className="px-4 py-4 text-right">
                  {getActionColumn(result)}
                </td>
                <td className="px-4 py-4 text-right font-semibold text-purple-600">
                  {formatNumber(result.yieldOnCost)}%
                </td>
                <td className="px-4 py-4 text-sm text-gray-600">
                  {result.notes && (
                    <span className={
                      result.notes.toLowerCase().includes('applied') 
                        ? 'px-2 py-1 bg-orange-200 text-orange-800 rounded-full text-xs font-semibold'
                        : ''
                    }>
                      {result.notes}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-4 border-t border-white/20 bg-white/5">
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded"></div>
            <span className="text-gray-600">Corporate Action Years</span>
          </div>
          {strategy === 'partial-drip' && (
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded"></div>
              <span className="text-gray-600">Cash Dividend Years</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-100 border border-blue-300 rounded"></div>
            <span className="text-gray-600">Regular Years</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataTable;