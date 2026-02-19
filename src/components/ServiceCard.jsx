// src/components/ServiceCard.jsx
import React from 'react';

const ServiceCard = ({ service, isYearly, exchangeRate = 155, isSelected, onSelect }) => {
  const monthlyPrice = service.monthlyUSD;
  const yearlyPrice = service.yearlyUSD || monthlyPrice * 12; // fallback if no yearly
  const displayPrice = isYearly ? yearlyPrice : monthlyPrice;
  const periodLabel = isYearly ? 'year' : 'month';
  const etbPrice = (monthlyPrice * exchangeRate).toFixed(0);

  const savings = isYearly && service.yearlyUSD
    ? (monthlyPrice * 12 - service.yearlyUSD).toFixed(2)
    : 0;

  return (
    <div
      className={`
        relative bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden
        border-2 ${isSelected ? 'border-indigo-500 ring-2 ring-indigo-300' : 'border-gray-200 dark:border-gray-700'}
        hover:shadow-xl hover:scale-[1.03] transition-all duration-300 cursor-pointer
      `}
      onClick={() => onSelect(service.id)}
    >
      <div className={`h-2 bg-${service.color}`}></div>

      {/* Selection checkbox */}
      <div className="absolute top-3 right-3">
        <input
          type="checkbox"
          checked={isSelected}
          readOnly
          className="h-5 w-5 text-indigo-600 rounded focus:ring-indigo-500"
        />
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            {service.icon} {service.name}
          </h3>
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
            {service.category}
          </span>
        </div>

        <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm">
          {service.description}
        </p>

        <div className="mt-6">
          <p className="text-3xl md:text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">
            ${displayPrice.toFixed(2)}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            per {periodLabel} (USD)
          </p>

          {!isYearly && (
            <p className="text-sm font-medium text-green-600 dark:text-green-400 mt-2">
              ≈ {etbPrice} ETB / month
            </p>
          )}

          {isYearly && savings > 0 && (
            <p className="text-sm text-green-600 dark:text-green-400 mt-1 font-medium">
              Save ${savings} vs monthly!
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;