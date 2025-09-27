import React from 'react';
import { TrendingUp, BarChart3, Banknote } from 'lucide-react';
import { InvestmentStrategy } from '../types';

interface StrategySelectorProps {
  activeStrategy: InvestmentStrategy;
  onStrategyChange: (strategy: InvestmentStrategy) => void;
}

const StrategySelector: React.FC<StrategySelectorProps> = ({
  activeStrategy,
  onStrategyChange
}) => {
  const strategies = [
    {
      id: 'full-drip' as InvestmentStrategy,
      icon: TrendingUp,
      title: 'Full DRIP',
      subtitle: 'All dividends reinvested',
      description: 'Maximum growth potential through complete dividend reinvestment',
      color: 'from-green-500 to-emerald-600'
    },
    {
      id: 'partial-drip' as InvestmentStrategy,
      icon: BarChart3,
      title: 'Partial DRIP',
      subtitle: 'Selective reinvestment',
      description: 'Cash taken in FY2007, FY2011, FY2012; DRIP in other years',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      id: 'no-drip' as InvestmentStrategy,
      icon: Banknote,
      title: 'No DRIP',
      subtitle: 'All dividends as cash',
      description: 'Regular cash flow with portfolio growth from corporate actions',
      color: 'from-purple-500 to-pink-600'
    }
  ];

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-xl border border-white/20">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Investment Strategies</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {strategies.map((strategy) => {
          const Icon = strategy.icon;
          const isActive = activeStrategy === strategy.id;
          
          return (
            <button
              key={strategy.id}
              onClick={() => onStrategyChange(strategy.id)}
              className={`relative p-6 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 text-left ${
                isActive
                  ? 'border-white bg-white/20 shadow-2xl'
                  : 'border-white/30 bg-white/5 hover:bg-white/10'
              }`}
            >
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${strategy.color} mb-4`}>
                <Icon className="h-6 w-6 text-white" />
              </div>
              
              <h3 className="text-lg font-bold text-gray-800 mb-1">{strategy.title}</h3>
              <p className="text-sm text-blue-600 font-semibold mb-3">{strategy.subtitle}</p>
              <p className="text-sm text-gray-600 leading-relaxed">{strategy.description}</p>
              
              {isActive && (
                <div className="absolute top-3 right-3">
                  <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-blue-500 rounded-full animate-pulse"></div>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default StrategySelector;