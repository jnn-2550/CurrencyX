// Communicates with the external exchange-rate API
const API_BASE_URL = "https://api.frankfurter.dev/v2";

export const fetchExchangeRate = async (bases, quotes) => {
  const url = new URL(`${API_BASE_URL}/rates`);
  //add query parameters for base and quotes
  url.searchParams.set("base", bases);
  url.searchParams.set("quotes", quotes);

  console.log("Requesting URL:", url.toString());

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch exchange rate: ${response.status}`);
  }
  const data = await response.json();
  return data;
}