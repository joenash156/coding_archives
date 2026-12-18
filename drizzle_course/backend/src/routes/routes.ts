import express, { Router, Request, Response } from "express";
import usersRouter from "./users.routes"



const router: Router = express.Router();

// testing route
router.get("/", testRoute);

function testRoute(_req: Request, res: Response) {
  res.json({ message: "Drizzle Lesson server is working!" });
}

// main routes
router.use("/user", usersRouter);


export default router;