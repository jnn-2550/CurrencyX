import {fetchExchangeRate} from '../services/exchangeRateService.js';

export const getRates = async (req, res) => {
  try {
    const { base, quotes } = req.query;
    if (!base || !quotes) {
      return res.status(400).json({ error: "Base and quotes parameters are required" });
    }
  
  const data = await fetchExchangeRate(
    base.toUpperCase(),
    quotes.toUpperCase()
  );

  res.status(200).json(data);

} catch (error) {
  res.status(500).json({ message: "unable to fetch exchange rates", error: error.message });
  }
}