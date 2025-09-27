import { HistoricalDataPoint } from '../types';

export const historicalData: HistoricalDataPoint[] = [
  { year: 'FY2002', dps: 0.10, avgPrice: 2.20, notes: 'Initial Investment' },
  { year: 'FY2003', dps: 0.15, avgPrice: 2.80, notes: 'Bonus 1:1 Applied' },
  { year: 'FY2004', dps: 0.20, avgPrice: 3.50, notes: 'Bonus 2:5 Applied' },
  { year: 'FY2005', dps: 0.25, avgPrice: 4.20, notes: '' },
  { year: 'FY2006', dps: 0.30, avgPrice: 5.80, notes: '' },
  { year: 'FY2007', dps: 0.40, avgPrice: 8.50, notes: 'Bonus 1:1 Applied' },
  { year: 'FY2008', dps: 0.50, avgPrice: 6.20, notes: '' },
  { year: 'FY2009', dps: 0.60, avgPrice: 4.80, notes: '' },
  { year: 'FY2010', dps: 0.80, avgPrice: 12.50, notes: 'Bonus 1:1 Applied' },
  { year: 'FY2011', dps: 1.00, avgPrice: 18.20, notes: '' },
  { year: 'FY2012', dps: 1.20, avgPrice: 22.50, notes: '' },
  { year: 'FY2013', dps: 1.50, avgPrice: 28.80, notes: '' },
  { year: 'FY2014', dps: 2.00, avgPrice: 42.50, notes: '' },
  { year: 'FY2015', dps: 2.50, avgPrice: 58.20, notes: '' },
  { year: 'FY2016', dps: 3.00, avgPrice: 85.50, notes: 'Split 1:1 Applied' },
  { year: 'FY2017', dps: 4.00, avgPrice: 95.20, notes: '' },
  { year: 'FY2018', dps: 5.00, avgPrice: 120.80, notes: '' },
  { year: 'FY2019', dps: 6.00, avgPrice: 142.50, notes: '' },
  { year: 'FY2020', dps: 7.00, avgPrice: 98.20, notes: '' },
  { year: 'FY2021', dps: 8.00, avgPrice: 185.50, notes: '' },
  { year: 'FY2022', dps: 9.00, avgPrice: 225.80, notes: 'Bonus 1:1 Applied' },
  { year: 'FY2023', dps: 10.00, avgPrice: 280.50, notes: '' },
  { year: 'FY2024', dps: 11.00, avgPrice: 350.20, notes: '' }
];

export const corporateActions = {
  'FY2003': { type: 'bonus', ratio: 1, description: 'Bonus Issue 1:1' },
  'FY2004': { type: 'bonus', ratio: 0.4, description: 'Bonus Issue 2:5' },
  'FY2007': { type: 'bonus', ratio: 1, description: 'Bonus Issue 1:1' },
  'FY2010': { type: 'bonus', ratio: 1, description: 'Bonus Issue 1:1' },
  'FY2016': { type: 'split', ratio: 1, description: 'Stock Split 1:1' },
  'FY2022': { type: 'bonus', ratio: 1, description: 'Bonus Issue 1:1' }
};

export const partialDripCashYears = ['FY2007', 'FY2011', 'FY2012'];

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

export const formatNumber = (num: number, decimals: number = 2): string => {
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals
  }).format(num);
};