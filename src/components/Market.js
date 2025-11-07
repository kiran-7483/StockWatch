import React, { useState, useEffect, useRef } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Format date to HH:MM:SS
const formatTime = (date) => date.toLocaleTimeString();

// Generate initial data (last 60 seconds)
const generateInitialData = (points = 60) => {
  const data = [];
  let price = 150 + Math.random() * 50;
  for (let i = points; i > 0; i--) {
    const time = new Date(new Date().getTime() - i * 1000); // 1 second interval
    price = price + (Math.random() - 0.5) * 2;
    data.push({ date: formatTime(time), close: parseFloat(price.toFixed(2)) });
  }
  return data;
};

const Market = () => {
  const [symbol, setSymbol] = useState("");
  const [chartData, setChartData] = useState([]);
  const [price, setPrice] = useState(null);
  const [prevPrice, setPrevPrice] = useState(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!symbol) {
      setChartData([]);
      setPrice(null);
      setPrevPrice(null);
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    const initialData = generateInitialData();
    setChartData(initialData);
    setPrice(initialData[initialData.length - 1].close);
    setPrevPrice(initialData[initialData.length - 2].close);

    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setChartData((prev) => {
        const lastPrice = prev[prev.length - 1].close;
        const newPrice = parseFloat((lastPrice + (Math.random() - 0.5) * 2).toFixed(2));
        const newDate = formatTime(new Date());

        const updated = [...prev, { date: newDate, close: newPrice }];
        if (updated.length > 60) updated.shift(); // keep last 60 points

        setPrevPrice(lastPrice);
        setPrice(newPrice);
        return updated;
      });
    }, 1000); // update every second

    return () => clearInterval(intervalRef.current);
  }, [symbol]);

  const priceChange = price && prevPrice ? price - prevPrice : 0;

  return (
    <div className="p-6 max-w-5xl mx-auto bg-gray-50 rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        Stock Market Dashboard
      </h1>

      <div className="mb-6 flex justify-center">
        <input
          type="text"
          value={symbol}
          onChange={(e) => setSymbol(e.target.value.toUpperCase())}
          placeholder="Enter stock symbol"
          className="border p-2 rounded w-1/4 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {price !== null && (
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-semibold text-gray-700">
            {symbol} Current Price:{" "}
            <span className={`${priceChange >= 0 ? "text-green-600" : "text-red-600"}`}>
              ${price.toFixed(2)}
            </span>
          </h2>
        </div>
      )}

      {chartData.length > 0 && (
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData}>
            <XAxis
              dataKey="date"
              tick={{ fontSize: 12 }}
              type="category"
              interval="preserveStartEnd"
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
      )}

      <div className="mt-6 text-center text-gray-600">
        {symbol
          ? `Simulated live stock prices for ${symbol}.`
          : "Enter a stock symbol to see chart and price."}
      </div>
    </div>
  );
};

export default Market;
