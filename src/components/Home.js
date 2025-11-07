import React, { useState, useEffect, useRef } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Demo stock data
const demoStocks = [
  { symbol: "AAPL", price: 174.32, change: 1.24, percent: 0.72 },
  { symbol: "GOOGL", price: 2880.12, change: -12.5, percent: -0.43 },
  { symbol: "MSFT", price: 301.55, change: 2.1, percent: 0.7 },
  { symbol: "TSLA", price: 1225.45, change: -5.3, percent: -0.43 },
  { symbol: "AMZN", price: 3450.22, change: 15.12, percent: 0.44 },
];

// Generate mini chart data
const generateMiniData = (basePrice) => {
  const data = [];
  let price = basePrice;
  for (let i = 0; i < 30; i++) {
    price = price + (Math.random() - 0.5) * 2;
    data.push({ day: i + 1, close: parseFloat(price.toFixed(2)) });
  }
  return data;
};

// Generate initial 60 points for live chart
const generateInitialLiveData = (basePrice) => {
  const data = [];
  let price = basePrice;
  const now = new Date();
  for (let i = 0; i < 60; i++) {
    const time = new Date(now.getTime() - (60 - i) * 1000); // seconds
    price = price + (Math.random() - 0.5) * 2;
    data.push({
      time: time.toLocaleTimeString(),
      close: parseFloat(price.toFixed(2)),
    });
  }
  return data;
};

const Home = () => {
  const [topStocks, setTopStocks] = useState([]);
  const [selectedStock, setSelectedStock] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [currentPrice, setCurrentPrice] = useState(null);
  const [hoveredStock, setHoveredStock] = useState(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    const stocksWithMini = demoStocks.map((stock) => ({
      ...stock,
      miniData: generateMiniData(stock.price),
    }));
    setTopStocks(stocksWithMini);

    // Default selected stock
    const defaultStock = stocksWithMini[0];
    setSelectedStock(defaultStock);
    const initialData = generateInitialLiveData(defaultStock.price);
    setChartData(initialData);
    setCurrentPrice(defaultStock.price);

    // Start live updates
    intervalRef.current = setInterval(() => {
      setChartData((prev) => {
        const lastPrice = prev[prev.length - 1].close;
        const newPrice = parseFloat((lastPrice + (Math.random() - 0.5) * 2).toFixed(2));
        const newTime = new Date().toLocaleTimeString();
        const updated = [...prev, { time: newTime, close: newPrice }];
        if (updated.length > 60) updated.shift(); // keep last 60 points
        setCurrentPrice(newPrice);
        return updated;
      });
    }, 1000); // update every second

    return () => clearInterval(intervalRef.current);
  }, []);

  const handleStockClick = (stock) => {
    setSelectedStock(stock);
    clearInterval(intervalRef.current);
    const initialData = generateInitialLiveData(stock.price);
    setChartData(initialData);
    setCurrentPrice(stock.price);

    intervalRef.current = setInterval(() => {
      setChartData((prev) => {
        const lastPrice = prev[prev.length - 1].close;
        const newPrice = parseFloat((lastPrice + (Math.random() - 0.5) * 2).toFixed(2));
        const newTime = new Date().toLocaleTimeString();
        const updated = [...prev, { time: newTime, close: newPrice }];
        if (updated.length > 60) updated.shift();
        setCurrentPrice(newPrice);
        return updated;
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-50 p-8">
      {/* Header */}
      <header className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="text-5xl font-extrabold text-blue-700 mb-4">
          📈 StockWatch
        </h1>
        <p className="text-gray-600 text-lg sm:text-xl">
          Real-time stock prices simulation
        </p>
      </header>

      {/* Top Stocks Grid */}
      <section className="max-w-6xl mx-auto mb-16">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center">
          Top Stocks Today
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {topStocks.map((stock) => (
            <div
              key={stock.symbol}
              onClick={() => handleStockClick(stock)}
              onMouseEnter={() => setHoveredStock(stock.symbol)}
              onMouseLeave={() => setHoveredStock(null)}
              className={`cursor-pointer bg-white rounded-2xl shadow-lg p-6 transition transform hover:-translate-y-1 hover:shadow-2xl ${
                selectedStock?.symbol === stock.symbol ? "border-2 border-blue-500" : ""
              }`}
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-2xl font-bold text-blue-600">{stock.symbol}</h3>
                <span
                  className={`text-sm font-semibold px-2 py-1 rounded ${
                    stock.change >= 0 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                  }`}
                >
                  {stock.change >= 0 ? "▲" : "▼"} {stock.percent.toFixed(2)}%
                </span>
              </div>

              <p className="text-3xl font-extrabold mt-2">${stock.price.toFixed(2)}</p>
              <p
                className={`mt-2 text-lg ${
                  stock.change >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {stock.change >= 0 ? "+" : "-"}${Math.abs(stock.change).toFixed(2)}
              </p>

              {/* Mini Chart */}
              {(hoveredStock === stock.symbol || selectedStock?.symbol === stock.symbol) && (
                <div className="mt-4">
                  <ResponsiveContainer width="100%" height={50}>
                    <LineChart data={stock.miniData}>
                      <Line
                        type="monotone"
                        dataKey="close"
                        stroke={stock.change >= 0 ? "#16a34a" : "#dc2626"}
                        dot={false}
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Selected Stock Live Line Chart */}
      {selectedStock && chartData.length > 0 && (
        <section className="max-w-6xl mx-auto mb-16 bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-3xl font-semibold text-gray-800 mb-4 text-center">
            {selectedStock.symbol} - Live Price Chart
          </h2>
          <p className="text-center text-gray-600 mb-6">
            Current Price:{" "}
            <span className="font-bold text-green-600">${currentPrice.toFixed(2)}</span>
          </p>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={chartData}>
              <XAxis
                dataKey="time"
                tick={{ fontSize: 12 }}
                minTickGap={20}
              />
              <YAxis domain={["auto", "auto"]} tick={{ fontSize: 12 }} />
              <Tooltip
                formatter={(value) => `$${value.toFixed(2)}`}
                labelFormatter={(label) => `Time: ${label}`}
              />
              <Line
                type="monotone"
                dataKey="close"
                stroke="#1f77b4"
                dot={false}
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </section>
      )}

      {/* Footer */}
      <footer className="max-w-6xl mx-auto text-center text-gray-600">
        <p className="text-md">
          🔍 Hover over a stock to see its mini chart or click to see the live line chart.
        </p>
      </footer>
    </div>
  );
};

export default Home;
