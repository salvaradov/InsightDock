const express = require("express");
const axios = require("axios");

const router = express.Router();

const symbol_map = {
  bitcoin: "BTC/USD",
  ethereum: "ETH/USD",
  tether: "USDT/USD",
  cardano: "ADA/USD",
  dogecoin: "DOGE/USD",
};

// GET /api/crypto
router.get("/", async (req, res) => {
  try {
    const response = await axios.get(
      "https://api.coingecko.com/api/v3/simple/price",
      {
        params: {
          ids: Object.keys(symbol_map).join(","),
          vs_currencies: "usd",
        },
      }
    );

    const data = response.data;
    const prices = {};

    for (const [coin, key] of Object.entries(symbol_map)) {
      prices[key] = data[coin]?.usd || 0;
    }

    res.json(prices);
  } catch (err) {
    console.error("Error obteniendo precios: ", err?.message ?? err);
    res.status(500).json({ error: "Error obteniendo precios" });
  }
});

module.exports = router;