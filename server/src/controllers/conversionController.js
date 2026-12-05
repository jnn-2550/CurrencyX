import {fetchExchangeRate} from '../services/exchangeRateService.js';
import { isValidCurrency } from '../services/currencyValidationService.js';

export const convertCurrency = async (req, res) => {
  try {
    // Get the values from the query parameters
    const { from, to, amount } = req.query;
    // validate the supplied values
    if (!from || !to || !amount) {
      return res.status(400).json({ message: "Please provide from, to, and amount parameters" });
    }

    // Validate currency code format
    const currencyPattern = /^[A-Za-z]{3}$/;

    if (!currencyPattern.test(from) || !currencyPattern.test(to)) {
      return res.status(400).json({ message: "Please provide valid 3-letter currency codes for 'from' and 'to'" });
    }

    // Validate amount is a positive number
    const numericAmount = Number(amount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return res.status(400).json({ message: "Please provide a valid positive amount" });
    }

    const baseCurrency = from.toUpperCase();
    const targetCurrency = to.toUpperCase();
// same currency conversion check
    if (!isValidCurrency(baseCurrency) || !isValidCurrency(targetCurrency)) {
      return res.status(400).json({ message: "Please provide valid currency codes" });
    }

    if (baseCurrency === targetCurrency) {
      return res.status(200).json({ from: baseCurrency,
       to: targetCurrency,
        OriginalAmount: numericAmount,
        exchangeRate: 1,
         convertedAmount: numericAmount });
    }

    // Fetch the exchange rate from the service
    const data = await fetchExchangeRate(
      baseCurrency, 
      targetCurrency
    );

    if (!data.length){
      return res.status(404).json({ message: "Exchange rate not found for the provided currencies" });
    }
    const exchangeRate = data[0].rate;

    // Calculate the converted amount
    const convertedAmount = numericAmount * exchangeRate;

    // Send the response
    res.status(200).json({
      from: baseCurrency,
      to: targetCurrency,
      originalAmount: numericAmount,
      exchangeRate: exchangeRate,
      convertedAmount: Number(convertedAmount.toFixed(2)), // Round to 2 decimal places
    });
  }
  catch (error) {
    res.status(502).json({ message: "Unable to convert currency", error: error.message });
  }
};