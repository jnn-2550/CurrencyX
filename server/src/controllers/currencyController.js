// Receives requests and controls response
export const getCurrencies = (req, res) => {
  const currencies = [
    {
      code: "KES",
      name: "Kenyan Shilling",
      symbol: "KSh",
    },
    {
      code: "USD",
      name: "United States Dollar",
      symbol: "$",
    },
    {
      code: "EUR",
      name: "Euro",
      symbol: "€",
    },
    {
      code: "GBP",
      name: "British Pound",
      symbol: "£",
    },
    {
      code: "JPY",
      name: "Japanese Yen",
      symbol: "¥",
    },
  ];

  res.status(200).json(currencies);
};