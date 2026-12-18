import express, { Router, Request, Response } from "express";
import paymentsRouter from "./payment.routes"

const router: Router = express.Router()

// testing route
router.get("/", testRoute);

function testRoute(_req: Request, res: Response) {
  res.json({
    success: true, 
    message: "Payment service server is working!" 
  });
}

// payment routes
router.use("/payment", paymentsRouter)

export default router