// src/components/ComparisonSummary.jsx
import React from 'react';

const ComparisonSummary = ({ selectedServices, isYearly, exchangeRate = 155 }) => {
  if (selectedServices.length === 0) return null;

  const totalMonthly = selectedServices.reduce((sum, s) => sum + s.monthlyUSD, 0);
  const totalYearly = selectedServices.reduce((sum, s) => sum + (s.yearlyUSD || s.monthlyUSD * 12), 0);

  const displayTotal = isYearly ? totalYearly : totalMonthly;
  const period = isYearly ? 'year' : 'month';
  const etbTotal = (totalMonthly * exchangeRate).toFixed(0);

  const savings = isYearly ? (totalMonthly * 12 - totalYearly).toFixed(2) : 0;

  return (
    <div className="mt-16 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8 shadow-lg border border-indigo-100 dark:border-indigo-900">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 text-indigo-700 dark:text-indigo-300">
        Your Selected Bundle
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Total Cost</p>
          <p className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">
            ${displayTotal.toFixed(2)}
          </p>
          <p className="text-sm mt-1">per {period} (USD)</p>
        </div>

        {!isYearly && (
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">In ETB (approx)</p>
            <p className="text-4xl font-extrabold text-green-600 dark:text-green-400">
              {etbTotal} ETB
            </p>
            <p className="text-sm mt-1">per month</p>
          </div>
        )}

        {isYearly && savings > 0 && (
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Savings vs Monthly</p>
            <p className="text-4xl font-extrabold text-green-600 dark:text-green-400">
              ${savings}
            </p>
            <p className="text-sm mt-1">by paying yearly</p>
          </div>
        )}
      </div>

      <p className="text-center mt-6 text-gray-600 dark:text-gray-300">
        You selected {selectedServices.length} service{selectedServices.length > 1 ? 's' : ''} — great way to bundle entertainment!
      </p>
    </div>
  );
};

export default ComparisonSummary;