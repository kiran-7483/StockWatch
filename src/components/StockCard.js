import React from "react";

export default function StockCard({ stock }) {
  const isPositive = parseFloat(stock.change) >= 0;

  return (
    <div className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition">
      <h2 className="text-lg font-semibold">{stock.symbol}</h2>
      <p className="text-2xl font-bold mt-2">₹{stock.price}</p>
      <p className={`mt-1 font-medium ${isPositive ? "text-green-600" : "text-red-600"}`}>
        {isPositive ? "▲" : "▼"} {stock.change}%
      </p>
    </div>
  );
}
