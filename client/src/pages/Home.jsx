import { useState } from "react";

import Navbar from "../components/Navbar";
import CurrencySelector from "../components/CurrencySelector";
import ConversionResult from "../components/ConversionResult";

import { convertCurrency } from "../services/currencyApi";

function Home() {
  const [amount, setAmount] = useState("1000");
  const [from, setFrom] = useState("KES");
  const [to, setTo] = useState("USD");

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  const handleConvert = async () => {
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const data = await convertCurrency(from, to, amount);
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />

      <main className="home-container" id="home">
        <section className="hero">
          <p className="subtitle">SMART CURRENCY CONVERSION</p>

          <h1>
            Convert currencies.
            <br />
            Explore the world.
          </h1>

          <p>
            Fast, simple and reliable currency conversion powered by CurrencyX.
          </p>
        </section>

        <section className="converter-card" id="converter">
          <h2>Currency Converter</h2>

          <p className="card-description">
            Enter an amount and select your currencies.
          </p>

          <div className="amount-field">
            <label>Amount</label>

            <input
              type="number"
              min="0"
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
            />
          </div>

          <div className="currency-row">
            <CurrencySelector
              label="From"
              currency={from}
              onChange={(e) => setFrom(e.target.value)}
            />

            <button
              className="swap-button"
              onClick={handleSwap}
              type="button"
              aria-label="Swap currencies"
            >
              ⇄
            </button>

            <CurrencySelector
              label="To"
              currency={to}
              onChange={(e) => setTo(e.target.value)}
            />
          </div>

          <button
            className="convert-button"
            onClick={handleConvert}
            disabled={loading}
          >
            {loading ? "Converting..." : "Convert Currency"}
          </button>

          {error && <p className="error-message">{error}</p>}

          <ConversionResult result={result} />
        </section>
      </main>
    </div>
  );
}

export default Home;
