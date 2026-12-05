import express from "express";
import { getRates } from "../controllers/rateController.js";

const router = express.Router();
router.get("/", getRates);
export default router;