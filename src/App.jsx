// src/App.jsx
import { useState } from 'react';
import { services } from './data/service';
import ServiceCard from './components/ServiceCard';
import BillingToggle from './components/BillingToggle';

function App() {
  const [isYearly, setIsYearly] = useState(false);

  // You can make this dynamic later (fetch from API or hardcode current)
  const exchangeRate = 155; // ≈ mid-Feb 2026 official/mid-market rate

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white">
      <header className="bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 py-12 md:py-20 text-center relative overflow-hidden">
        {/* Optional subtle background pattern or shine */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_30%_70%,white_0%,transparent_50%)]" />
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white drop-shadow-lg">
          Ethiopian Streaming Price Checker
        </h1>
        
        <p className="mt-5 text-lg md:text-xl text-indigo-100 max-w-3xl mx-auto px-6 opacity-95">
          Compare Netflix, Spotify, YouTube Premium, Disney+ & more<br />
          <span className="font-medium">USD prices + ≈ ETB (current rates ~{exchangeRate} ETB per USD)</span>
        </p>

        {isYearly && (
          <p className="mt-3 text-base text-indigo-200">
            Save more with yearly billing — up to 20% off on many plans!
          </p>
        )}
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-7xl">
        <div className="flex justify-center mb-10">
          <BillingToggle isYearly={isYearly} setIsYearly={setIsYearly} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {services.map((service) => (
            <ServiceCard 
              key={service.id} 
              service={service} 
              isYearly={isYearly} 
              exchangeRate={exchangeRate} // pass down if you want ETB shown in cards
            />
          ))}
        </div>
      </main>

      <footer className="text-center py-8 text-gray-500 dark:text-gray-400 text-sm border-t border-gray-200 dark:border-gray-800 mt-12">
        Built with React + Tailwind CSS • Prices are approximate & may change • 
        Exchange rate used: ~{exchangeRate} ETB/USD (Feb 2026 mid-market)
      </footer>
    </div>
  );
}

export default App;