// Configures Express,middleware and routes
import express from 'express';
import cors from "cors";
import currencyRoutes from "./routes/currencyRoutes.js";
import rateRoutes from "./routes/rateRouters.js";
import conversionRoutes from "./routes/conversionRoutes.js";

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.get('/', (req,res)=> {
  res.send("Welcome to CurrencyX API. Use /api/currencies to get the list of currencies and /api/rates to get the exchange rates.");
});

app.use("/api/currencies", currencyRoutes);
app.use("/api/rates", rateRoutes);
app.use("/api/convert", conversionRoutes);
export default app;