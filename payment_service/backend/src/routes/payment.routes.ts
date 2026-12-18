import express, { Router } from "express";
import { initializePayment, verifyPayment } from "../controllers/payment.controllers";

const router: Router = express.Router()

/**
 * router to initialize payment
 * POST:// api/payment/initialize
 */
router.post("/initialize", initializePayment);

/**
 * router to verify payment
 * GET:// api/payment/verify/:reference
 */
router.get("/verify/:reference", verifyPayment);


export default router