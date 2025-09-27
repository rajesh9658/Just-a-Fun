import React, { useState, useEffect } from 'react';
import InvestmentInput from './components/InvestmentInput';
import StrategySelector from './components/StrategySelector';
import DataTable from './components/DataTable';
import SummaryDashboard from './components/SummaryDashboard';
import StrategyComparison from './components/StrategyComparison';
import { calculateInvestmentScenario } from './utils/calculations';
import { InvestmentStrategy, CalculationResult, SummaryMetrics } from './types';
import { AlertTriangle, Info } from 'lucide-react';

function App() {
  const [initialInvestment, setInitialInvestment] = useState(100000);
  const [activeStrategy, setActiveStrategy] = useState<InvestmentStrategy>('full-drip');
  const [results, setResults] = useState<{
    [key in InvestmentStrategy]: { results: CalculationResult[]; summary: SummaryMetrics }
  }>({
    'full-drip': { results: [], summary: {} as SummaryMetrics },
    'partial-drip': { results: [], summary: {} as SummaryMetrics },
    'no-drip': { results: [], summary: {} as SummaryMetrics }
  });

  const calculateAllStrategies = () => {
    const strategies: InvestmentStrategy[] = ['full-drip', 'partial-drip', 'no-drip'];
    const newResults = { ...results };

    strategies.forEach(strategy => {
      newResults[strategy] = calculateInvestmentScenario(initialInvestment, strategy);
    });

    setResults(newResults);
  };

  useEffect(() => {
    calculateAllStrategies();
  }, []);

  const handleInvestmentChange = (amount: number) => {
    setInitialInvestment(amount);
  };

  const handleUpdate = () => {
    calculateAllStrategies();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              DRIP Investment Simulator
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-6">
              Analyze the power of dividend reinvestment with Titan Company Ltd.
            </p>
            <div className="text-sm text-blue-200">
              Investment Period: February 2002 - March 2024 | 22+ Years of Growth Analysis
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        {/* Warning Banner */}
        <div className="bg-yellow-50/80 backdrop-blur-sm border border-yellow-200 rounded-xl p-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-lg font-semibold text-yellow-800 mb-2">Important Disclaimer</h3>
              <div className="text-sm text-yellow-700 space-y-1">
                <p>• This simulator uses estimated historical data for demonstration purposes</p>
                <p>• Actual dividend rates and stock prices may have differed from the estimates used</p>
                <p>• Past performance does not guarantee future results</p>
                <p>• Consult actual financial records and professional advisors for investment decisions</p>
              </div>
            </div>
          </div>
        </div>

        {/* Input Section */}
        <InvestmentInput
          initialInvestment={initialInvestment}
          onInvestmentChange={handleInvestmentChange}
          onUpdate={handleUpdate}
        />

        {/* Strategy Selector */}
        <StrategySelector
          activeStrategy={activeStrategy}
          onStrategyChange={setActiveStrategy}
        />

        {/* Summary Dashboard */}
        <SummaryDashboard
          summary={results[activeStrategy].summary}
          strategy={activeStrategy}
        />

        {/* Data Table */}
        <DataTable
          results={results[activeStrategy].results}
          strategy={activeStrategy}
        />

        {/* Strategy Comparison */}
        <StrategyComparison
          fullDrip={results['full-drip'].summary}
          partialDrip={results['partial-drip'].summary}
          noDrip={results['no-drip'].summary}
        />

        {/* Information Section */}
        <div className="bg-blue-50/80 backdrop-blur-sm border border-blue-200 rounded-xl p-6">
          <div className="flex items-start gap-3">
            <Info className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-lg font-semibold text-blue-800 mb-3">About This Simulation</h3>
              <div className="text-sm text-blue-700 space-y-2">
                <p><strong>Corporate Actions Included:</strong> All major bonus issues (2003, 2004, 2007, 2010, 2022) and stock split (2016)</p>
                <p><strong>DRIP Logic:</strong> Dividends reinvested at annual average price, new shares participate in future corporate actions</p>
                <p><strong>Partial DRIP:</strong> Cash taken in FY2007, FY2011, FY2012; reinvestment in all other years</p>
                <p><strong>Calculations:</strong> All figures adjusted for corporate actions to ensure consistency</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-300">
            Built for educational purposes | Not investment advice | 
            <span className="text-blue-400"> Always consult qualified financial advisors</span>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;