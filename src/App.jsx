import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [convertedAmount, setConvertedAmount] = useState("");
  const [exchangeRate, setExchangeRate] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch exchange rate
  useEffect(() => {
    const getExchange = async () => {
      try {
        setLoading(true);
        setError("");
        let url = `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`;
        const response = await axios.get(url);
        setExchangeRate(response.data.rates[toCurrency]);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch exchange rate. Try again later.");
        setLoading(false);
      }
    };

    getExchange();
  }, [fromCurrency, toCurrency]);

  // Calculate conversion when rate or amount changes
  useEffect(() => {
    if (exchangeRate !== null) {
      const result = (amount * exchangeRate).toFixed(2);
      setConvertedAmount(result);

      // Add to history
      if (amount > 0) {
        setHistory((prev) => [
          { id: Date.now(), from: fromCurrency, to: toCurrency, amount, result },
          ...prev.slice(0, 4), // keep only 5 entries
        ]);
      }
    }
  }, [amount, exchangeRate]);

  const handleAmountChange = (e) => {
    const value = parseFloat(e.target.value);
    setAmount(isNaN(value) ? 0 : value);
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div className="main">
      <header className="card">
        <h1>💱 Currency Converter</h1>

        <div className="input-section">
          <label>Amount:</label>
          <input
            type="number"
            value={amount}
            onChange={handleAmountChange}
            min="0"
          />
        </div>

        <div className="converter">
          <div>
            <label>From:</label>
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
            >
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="JPY">JPY - Yen</option>
              <option value="AUD">AUD - Australian Dollar</option>
              <option value="CAD">CAD - Canadian Dollar</option>
              <option value="CNY">CNY - Chinese Yuan</option>
              <option value="INR">INR - Indian Rupee</option>
              <option value="BRL">BRL - Brazilian Real</option>
              <option value="ZAR">ZAR - South African Rand</option>
            </select>
          </div>

          <button className="swap-btn" onClick={swapCurrencies}>
            ⇄ Swap
          </button>

          <div>
            <label>To:</label>
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
            >
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="JPY">JPY - Yen</option>
              <option value="AUD">AUD - Australian Dollar</option>
              <option value="CAD">CAD - Canadian Dollar</option>
              <option value="CNY">CNY - Chinese Yuan</option>
              <option value="INR">INR - Indian Rupee</option>
              <option value="BRL">BRL - Brazilian Real</option>
              <option value="ZAR">ZAR - South African Rand</option>
            </select>
          </div>
        </div>

        {loading ? (
          <p className="loading">⏳ Fetching rate...</p>
        ) : error ? (
          <p className="error">{error}</p>
        ) : (
          <>
            <p className="result">
              {amount} {fromCurrency} ={" "}
              <strong>
                {convertedAmount} {toCurrency}
              </strong>
            </p>
            <p className="rate">
              Exchange Rate: 1 {fromCurrency} = {exchangeRate} {toCurrency}
            </p>
          </>
        )}
      </header>

      {/* Conversion History */}
      {history.length > 0 && (
        <section className="history card">
          <h2>📊 Recent Conversions</h2>
          <ul>
            {history.map((item) => (
              <li key={item.id}>
                {item.amount} {item.from} → {item.result} {item.to}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export default App;
