// Start the server and controls the response
import app from "./app.js";
const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
  console.log(`CurrencyX backend is running on port ${PORT}`);
})
