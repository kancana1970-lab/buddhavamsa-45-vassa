import { useState, useEffect } from 'react';

const Header = ({ currentVassa, setCurrentVassa, progress, totalVassas, badgesClicked }) => {
  return (
    <header className="bg-parchment maroon text-gold border-b border-gold/20">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tighter">
          { 'မြhatthe - 45 Vassa Buddhavamsa Journey' }
        </h1>
        <div className="flex items-center gap-2">
          <span className="text-sm maroon">
            { 'ပြီးမြောက်ပြီး: ' }{progress} / {totalVassas} { 'ဝါ' }
          </span>
          <button
            onClick={badgesClicked}
            className="px-4 py-2 bg-gold text-maroon font-medium rounded hover:bg-gold/90 transition-colors"
          >
            { 'ဒမ္မမှတ်တမ်း Badges' }
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
