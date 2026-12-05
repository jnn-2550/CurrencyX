// Defines the API endpoints
import express, { Router } from 'express';
import { getCurrencies } from '../controllers/currencyController.js';
const router = express.Router();

router.get("/", getCurrencies);

export default router;