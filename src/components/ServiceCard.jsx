const exchangeRate = 155; // update when needed (or make it a prop from App)

const monthlyETB = (service.monthlyUSD * exchangeRate).toFixed(0); // or .toFixed(2) if you want decimals
const yearlyETB   = (service.yearlyUSD  * exchangeRate).toFixed(0);

// then in JSX:
<div className="mt-6">
  <p className="text-3xl md:text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">
    ${price.toFixed(2)}
  </p>
  <p className="text-sm text-gray-500 dark:text-gray-400">
    {isYearly ? `Per year (USD)` : `Per month (USD)`}
  </p>

  <p className="text-sm font-medium text-green-600 dark:text-green-400 mt-2">
    ≈ {isYearly ? yearlyETB : monthlyETB} ETB {isYearly ? '/ year' : '/ month'}
  </p>

  {isYearly && service.yearlyUSD < service.monthlyUSD * 12 && (
    <p className="text-sm text-green-600 dark:text-green-400 mt-1 font-medium">
      Save ${(service.monthlyUSD * 12 - service.yearlyUSD).toFixed(2)} vs monthly!
    </p>
  )}
</div>