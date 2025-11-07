import React, { useState } from 'react';

export default function StockSearch({ onSearch, history, clearHistory }) {
  const [symbol, setSymbol] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (symbol.trim() === '') return;
    onSearch(symbol.toUpperCase());
    setSymbol('');
  };

  return (
    <div className="text-center mt-8">
      <form onSubmit={handleSearch} className="flex justify-center gap-2">
        <input
          type="text"
          placeholder="Enter Stock Symbol (e.g. ZOMATO, SENSEX)"
          value={symbol}
          onChange={(e) => setSymbol(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 w-64 focus:ring focus:ring-indigo-300"
        />
        <button type="submit" className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700">
          Search
        </button>
      </form>

      {history.length > 0 && (
        <div className="mt-4">
          <h3 className="font-semibold">Recent Searches:</h3>
          <div className="flex flex-wrap justify-center gap-2 mt-2">
            {history.map((item, index) => (
              <button
                key={index}
                onClick={() => onSearch(item)}
                className="bg-gray-200 px-3 py-1 rounded-full text-sm hover:bg-gray-300"
              >
                {item}
              </button>
            ))}
          </div>
          <button
            onClick={clearHistory}
            className="mt-3 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
          >
            Clear History
          </button>
        </div>
      )}
    </div>
  );
}
