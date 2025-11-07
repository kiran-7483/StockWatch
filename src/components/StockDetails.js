import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const API_KEY = "demo"; // Replace with your own Alpha Vantage API key

const StockDetails = () => {
  const { symbol } = useParams();
  const [stockData, setStockData] = useState([]);
  const [price, setPrice] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStock = async () => {
      try {
        // Get intraday prices
        const res = await axios.get(
          `https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=${symbol}&interval=5min&apikey=${API_KEY}`
        );
        const timeSeries = res.data["Time Series (5min)"];
        if (!timeSeries) throw new Error("Invalid stock symbol");

        const data = Object.keys(timeSeries)
          .map((time) => ({
            time,
            price: parseFloat(timeSeries[time]["4. close"]),
          }))
          .reverse();

        setStockData(data);
        setPrice(data[data.length - 1].price);
      } catch (err) {
        setError("Unable to fetch stock data. Try another symbol.");
      }
    };

    fetchStock();
  }, [symbol]);

  if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;
  if (!stockData.length) return <div className="text-center mt-10">Loading...</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-2">{symbol} Stock Details</h2>
      <h3 className="text-xl mb-4">Current Price: ${price}</h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={stockData}>
          <XAxis dataKey="time" hide />
          <YAxis domain={["auto", "auto"]} />
          <Tooltip />
          <Line type="monotone" dataKey="price" stroke="#facc15" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StockDetails;
