// src/components/BillingToggle.jsx
import React from 'react';

const BillingToggle = ({ isYearly, setIsYearly }) => {
  return (
    <div className="flex items-center justify-center mb-10">
      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          checked={isYearly}
          onChange={() => setIsYearly(!isYearly)}
          className="sr-only peer"
        />
        <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
      </label>
      <span className="ml-3 text-sm font-medium text-gray-900 dark:text-gray-300">
        {isYearly ? 'Yearly Billing' : 'Monthly Billing'}
      </span>
      {isYearly && (
        <span className="ml-2 text-xs text-green-600 dark:text-green-400 font-medium">
          (Save up to 30% on some plans!)
        </span>
      )}
    </div>
  );
};

export default BillingToggle;