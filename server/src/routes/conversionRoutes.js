import express from "express";
import {convertCurrency} from "../controllers/conversionController.js";
// creates a separate router for the conversion endpoint
const router = express.Router();
// tells Express to execute the convertCurrency function when a GET request is made to the /api/convert endpoint
router.get("/", convertCurrency);

export default router;