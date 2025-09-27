import React from 'react';
import { DollarSign, Calculator } from 'lucide-react';

interface InvestmentInputProps {
  initialInvestment: number;
  onInvestmentChange: (amount: number) => void;
  onUpdate: () => void;
}

const InvestmentInput: React.FC<InvestmentInputProps> = ({
  initialInvestment,
  onInvestmentChange,
  onUpdate
}) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value) || 0;
    if (value >= 1000 && value <= 1000000) {
      onInvestmentChange(value);
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-xl border border-white/20">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl">
          <DollarSign className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Investment Parameters</h2>
          <p className="text-gray-600">Configure your initial investment for Titan Company Ltd.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Initial Investment Amount
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 font-semibold">
              ₹
            </span>
            <input
              type="number"
              min="1000"
              max="1000000"
              step="1000"
              value={initialInvestment}
              onChange={handleInputChange}
              className="w-full pl-8 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-200 transition-all duration-300 text-lg font-semibold"
              placeholder="100000"
            />
          </div>
          <p className="text-sm text-gray-500 mt-2">
            Minimum: ₹1,000 | Maximum: ₹10,00,000
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Investment Details
          </label>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Company:</span>
              <span className="font-semibold text-gray-800">Titan Company Ltd. (TITAN.NS)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Start Date:</span>
              <span className="font-semibold text-gray-800">February 1, 2002</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Initial Share Price:</span>
              <span className="font-semibold text-gray-800">₹2.00</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Initial Shares:</span>
              <span className="font-semibold text-blue-600">
                {(initialInvestment / 2).toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={onUpdate}
        className="mt-6 w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg flex items-center justify-center gap-2"
      >
        <Calculator className="h-5 w-5" />
        Update Calculations
      </button>
    </div>
  );
};

export default InvestmentInput;