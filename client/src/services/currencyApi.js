const API_BASE_URL = "http://localhost:5000/api";

export const convertCurrency = async (from, to, amount) => {
  const url = new URL(`${API_BASE_URL}/convert`);
//constructs the URL for the conversion endpoint and adds query parameters for the from, to, and amount values
  url.searchParams.set("from", from);
  url.searchParams.set("to", to);
  url.searchParams.set("amount", amount);
  
  const response = await fetch(url);
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Failed to convert currency");
  }
  return data;
};
