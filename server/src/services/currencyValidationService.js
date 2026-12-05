const supportedCurrencies = [
  "KES",
  "USD",
  "EUR",
  "GBP",
  "JPY",
  "AUD",
  "CAD",
  "CHF",
  "INR",
  "ZAR",
];

export const isValidCurrency = (currencyCode) => {
  if(!currencyCode){
    return false;
  }

  const normalizedCode = currencyCode.toUpperCase();
  return supportedCurrencies.includes(normalizedCode);
}