import React, { useState, useEffect } from "react";
import Plot from "react-plotly.js";
import axios from "axios";
import { motion } from "framer-motion";

const SYMBOLS = ["BTC/USD", "ETH/USD", "USDT/USD", "ADA/USD", "DOGE/USD"];

interface CryptoData {
  [key: string]: number[];
}

const CryptoChart: React.FC = () => {
  const [data, setData] = useState<CryptoData>(
    SYMBOLS.reduce((acc, sym) => {
      acc[sym] = [];
      return acc;
    }, {} as CryptoData)
  );

  const [favorites, setFavorites] = useState<string[]>([]);

  // 1. Traer favoritos del usuario logueado
  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const res = await axios.get("http://localhost:5000/favorites/list", { withCredentials: true });
        if (res.data.success) {
          setFavorites(res.data.favorites);
        }
      } catch (err) {
        console.error("Error cargando favoritos:", err);
      }
    };
    fetchFavorites();
  }, []);

  // 2. Traer precios periódicamente
  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const res = await axios.get("http://localhost:5000/crypto");
        const prices = res.data;

        setData((prev) => {
          const newData: CryptoData = { ...prev };
          for (let sym of SYMBOLS) {
            newData[sym] = [...newData[sym].slice(-19), prices[sym]];
          }
          return newData;
        });
      } catch (err) {
        console.error(err);
      }
    };

    fetchPrices();
    const interval = setInterval(fetchPrices, 60000);
    return () => clearInterval(interval);
  }, []);

  // 3. Manejo de favoritos
  const toggleFavorite = async (symbol: string) => {
    try {
      if (favorites.includes(symbol)) {
        // eliminar favorito
        await axios.post(
          "http://localhost:5000/favorites/delete",
          { symbol },
          { withCredentials: true }
        );
        setFavorites(favorites.filter((f) => f !== symbol));
      } else {
        // agregar favorito
        await axios.post(
          "http://localhost:5000/favorites/add",
          { symbol },
          { withCredentials: true }
        );
        setFavorites([...favorites, symbol]);
      }
    } catch (err) {
      console.error("Error en toggleFavorite:", err);
    }
  };

  // 4. Render
  return (
    <motion.div
      className="dashboard-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h3 className="dashboard-title">Dashboard Criptomonedas</h3>
      <p className="dashboard-intro">
        Monitoreo de precios en tiempo real (CoinGecko API)
      </p>

      <div className="charts-grid">
        {SYMBOLS.map((sym, i) => {
          const prices = data[sym];
          const last = prices[prices.length - 1] || 0;
          const prev = prices[prices.length - 2] || last;
          const changePercent = prev === 0 ? 0 : ((last - prev) / prev) * 100;
          const changeColor = changePercent >= 0 ? "green" : "red";
          const changeArrow = changePercent >= 0 ? "▲" : "▼";
          const minY = Math.min(...prices) * 0.98;
          const maxY = Math.max(...prices) * 1.02;

          const isFav = favorites.includes(sym);

          return (
            <motion.div
              key={sym}
              className="chart-card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h4>{sym}</h4>
                <button
                  onClick={() => toggleFavorite(sym)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "1.2rem",
                    color: isFav ? "gold" : "gray"
                  }}
                  title={isFav ? "Eliminar de favoritos" : "Agregar a favoritos"}
                >
                  ★
                </button>
              </div>
              <span style={{ color: changeColor, fontWeight: "bold", fontSize: "1rem" }}>
                {changeArrow} {changePercent.toFixed(2)}%
              </span>
              <Plot
                data={[
                  {
                    x: prices.map((_, idx) => idx + 1),
                    y: prices,
                    type: "scatter",
                    mode: "lines+markers",
                    marker: { color: "blue" },
                    line: { shape: "spline" },
                  },
                ]}
                layout={{
                  height: 300,
                  margin: { t: 20, r: 20, l: 40, b: 40 },
                  xaxis: { title: "Tiempo (30s)" },
                  yaxis: { title: "USD", range: [minY, maxY] },
                  autosize: true,
                }}
                useResizeHandler={true}
                style={{ width: "100%", height: 300 }}
                config={{ displayModeBar: false }}
              />
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default CryptoChart;